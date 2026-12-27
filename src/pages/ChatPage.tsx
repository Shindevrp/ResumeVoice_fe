import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { BookOpen, Compass, Lightbulb, Menu, MessageCircle, PanelLeftOpen, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChatMessage } from '../components/ChatMessage'
import { Composer } from '../components/Composer'
import { Sidebar } from '../components/Sidebar'
import { api } from '../lib/api'
import { getUser } from '../lib/auth'

const prompts = [
  { icon: Lightbulb, label: 'Brainstorm ideas', prompt: 'Help me brainstorm creative ideas for a new project' },
  { icon: BookOpen, label: 'Learn something', prompt: 'Teach me something useful in a simple way' },
  { icon: Compass, label: 'Make a plan', prompt: 'Help me turn a goal into a practical step-by-step plan' },
  { icon: MessageCircle, label: 'Write & refine', prompt: 'Help me improve a piece of writing' },
]

export function ChatPage() {
  const { threadId } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const user = getUser()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ['messages', threadId],
    queryFn: () => api.messages(threadId!),
    enabled: Boolean(threadId),
    retry: false,
  })

  const send = useMutation({
    mutationFn: ({ id, content }: { id: string; content: string }) => api.sendMessage(id, content),
    onSuccess: ({ thread, messages: updatedMessages }) => {
      queryClient.setQueryData(['messages', thread.id], updatedMessages)
      queryClient.invalidateQueries({ queryKey: ['threads'] })
    },
  })

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, send.isPending])

  const handleSend = (content: string) => {
    const id = threadId ?? crypto.randomUUID()
    if (!threadId) navigate(`/chat/${id}`, { replace: true })
    send.mutate({ id, content })
  }

  const isEmpty = !threadId || (!isLoading && messages.length === 0)

  return (
    <main className="flex h-screen overflow-hidden bg-paper">
      {!sidebarCollapsed && <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onCollapse={() => setSidebarCollapsed(true)} />}
      <section className="relative flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-200/70 bg-paper/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-2">
            <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 lg:hidden" aria-label="Open navigation"><Menu size={20} /></button>
            {sidebarCollapsed && <button onClick={() => setSidebarCollapsed(false)} className="hidden rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 lg:block" aria-label="Open navigation"><PanelLeftOpen size={19} /></button>}
            <div>
              <p className="text-sm font-semibold text-ink">{isEmpty ? 'New conversation' : 'Conversation'}</p>
              <p className="hidden text-[11px] text-neutral-400 sm:block">Alba AI · Ready to help</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online
          </div>
        </header>

        {isEmpty ? (
          <div className="noise flex flex-1 overflow-y-auto px-5">
            <div className="m-auto w-full max-w-3xl py-10 text-center">
              <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-moss text-sage"><Sparkles size={25} /></div>
              <p className="mb-2 text-sm font-semibold text-sage">GOOD {new Date().getHours() < 12 ? 'MORNING' : new Date().getHours() < 18 ? 'AFTERNOON' : 'EVENING'}, {user?.name?.split(' ')[0]?.toUpperCase() ?? 'GURU'}</p>
              <h1 className="font-display text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl">What can we explore?</h1>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-neutral-500">Bring a question, an unfinished thought, or a goal. We’ll work through it together.</p>
              <div className="mt-9"><Composer onSend={handleSend} disabled={send.isPending} compact /></div>
              <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-4">
                {prompts.map(({ icon: Icon, label, prompt }) => (
                  <button key={label} onClick={() => handleSend(prompt)} className="group flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white/65 px-3 py-3 text-xs font-medium text-neutral-600 transition hover:-translate-y-0.5 hover:border-[#b7c5bb] hover:bg-white hover:text-sage hover:shadow-sm">
                    <Icon size={15} className="text-neutral-400 group-hover:text-sage" /> {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 sm:px-8">
              <div className="mx-auto max-w-3xl py-6 sm:py-10">
                {isLoading ? (
                  <div className="space-y-5">{[1, 2, 3].map((item) => <div key={item} className={`h-16 animate-pulse rounded-2xl bg-neutral-200/60 ${item % 2 ? 'ml-auto w-2/3' : 'w-4/5'}`} />)}</div>
                ) : messages.map((message) => <ChatMessage key={message.id} message={message} />)}
                {send.isPending && (
                  <div className="flex items-center gap-4 py-5">
                    <div className="grid h-8 w-8 place-items-center rounded-xl bg-sage text-white"><Sparkles size={15} /></div>
                    <div className="flex gap-1 rounded-full bg-white px-4 py-3 shadow-sm">
                      {[1, 2, 3].map((dot) => <span key={dot} className="typing-dot h-1.5 w-1.5 rounded-full bg-neutral-400" />)}
                    </div>
                  </div>
                )}
                {send.error && <p className="my-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{send.error.message}</p>}
              </div>
            </div>
            <div className="shrink-0 bg-paper px-4 pb-4 pt-2 sm:px-8 sm:pb-5"><Composer onSend={handleSend} disabled={send.isPending} /></div>
          </>
        )}
      </section>
    </main>
  )
}
