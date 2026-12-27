import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LogOut, MessageSquare, MoreHorizontal, PanelLeftClose, Plus, Search, Trash2, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api, type Thread } from '../lib/api'
import { clearSession, getUser } from '../lib/auth'
import { BrandMark } from './BrandMark'

interface SidebarProps {
  open: boolean
  onClose: () => void
  onCollapse: () => void
}

function groupThreads(threads: Thread[]) {
  const now = new Date()
  return threads.reduce<Record<string, Thread[]>>((groups, thread) => {
    const date = new Date(thread.updatedAt)
    const diff = (now.getTime() - date.getTime()) / 86_400_000
    const label = diff < 1 && date.getDate() === now.getDate() ? 'Today' : diff < 7 ? 'Previous 7 days' : 'Older'
    groups[label] = [...(groups[label] ?? []), thread]
    return groups
  }, {})
}

export function Sidebar({ open, onClose, onCollapse }: SidebarProps) {
  const navigate = useNavigate()
  const { threadId } = useParams()
  const queryClient = useQueryClient()
  const user = getUser()
  const [search, setSearch] = useState('')
  const [menuId, setMenuId] = useState<string | null>(null)
  const { data: threads = [], isLoading } = useQuery({ queryKey: ['threads'], queryFn: api.threads })
  const filtered = useMemo(() => threads.filter((thread) => thread.title.toLowerCase().includes(search.toLowerCase())), [threads, search])
  const groups = groupThreads(filtered)

  const removeThread = useMutation({
    mutationFn: api.deleteThread,
    onSuccess: (_, deletedId) => {
      queryClient.invalidateQueries({ queryKey: ['threads'] })
      if (threadId === deletedId) navigate('/chat')
    },
  })

  const startChat = () => {
    navigate(`/chat/${crypto.randomUUID()}`)
    onClose()
  }

  return (
    <>
      {open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-30 bg-black/20 backdrop-blur-[2px] lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[292px] flex-col border-r border-[#e4e5e0] bg-[#f1f2ee] transition-transform duration-300 lg:relative lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 pb-4 pt-5">
          <BrandMark />
          <div className="flex items-center gap-1">
            <button onClick={onCollapse} className="hidden rounded-lg p-2 text-neutral-500 transition hover:bg-white hover:text-ink lg:block" aria-label="Collapse sidebar"><PanelLeftClose size={18} /></button>
            <button onClick={onClose} className="rounded-lg p-2 text-neutral-500 hover:bg-white lg:hidden" aria-label="Close sidebar"><X size={19} /></button>
          </div>
        </div>

        <div className="px-4">
          <button onClick={startChat} className="flex w-full items-center justify-center gap-2 rounded-xl bg-sage px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#39564a] active:scale-[.98]">
            <Plus size={17} /> New conversation
          </button>
          <div className="relative mt-3">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search conversations" className="w-full rounded-xl border border-transparent bg-white/65 py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-300 focus:bg-white" />
          </div>
        </div>

        <div className="mt-5 flex-1 overflow-y-auto px-3 pb-4">
          {isLoading && <div className="space-y-2 px-1">{[1, 2, 3].map((item) => <div key={item} className="h-10 animate-pulse rounded-lg bg-neutral-200/70" />)}</div>}
          {!isLoading && threads.length === 0 && (
            <div className="mx-2 mt-8 text-center text-sm leading-6 text-neutral-400">
              <MessageSquare className="mx-auto mb-3 h-6 w-6" />
              Your conversations will appear here.
            </div>
          )}
          {Object.entries(groups).map(([label, items]) => (
            <div key={label} className="mb-5">
              <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-neutral-400">{label}</p>
              {items.map((thread) => (
                <div key={thread.id} className="group relative">
                  <button onClick={() => { navigate(`/chat/${thread.id}`); onClose() }} className={`mb-0.5 w-full truncate rounded-lg py-2.5 pl-3 pr-10 text-left text-[13px] transition ${thread.id === threadId ? 'bg-white font-semibold text-ink shadow-sm' : 'text-neutral-600 hover:bg-white/70 hover:text-ink'}`}>
                    {thread.title}
                  </button>
                  <button onClick={() => setMenuId(menuId === thread.id ? null : thread.id)} aria-label="Conversation options" className={`absolute right-2 top-2 rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-ink ${menuId === thread.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}><MoreHorizontal size={16} /></button>
                  {menuId === thread.id && (
                    <button onClick={() => { removeThread.mutate(thread.id); setMenuId(null) }} className="absolute right-2 top-9 z-10 flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-red-600 shadow-lg hover:bg-red-50">
                      <Trash2 size={14} /> Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="border-t border-[#dfe1dc] p-3">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#d9c8b9] text-sm font-bold text-[#634c39]">{user?.name?.[0]?.toUpperCase() ?? 'G'}</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">{user?.name ?? 'Guru'}</p>
              <p className="truncate text-[11px] text-neutral-500">{user?.email}</p>
            </div>
            <button onClick={() => { clearSession(); navigate('/login') }} className="rounded-lg p-2 text-neutral-400 hover:bg-white hover:text-red-600" aria-label="Sign out"><LogOut size={17} /></button>
          </div>
        </div>
      </aside>
    </>
  )
}
