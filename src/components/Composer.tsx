import { ArrowUp, Paperclip } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface ComposerProps {
  onSend: (message: string) => void
  disabled?: boolean
  compact?: boolean
}

export function Composer({ onSend, disabled = false, compact = false }: ComposerProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return
    textarea.style.height = 'auto'
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`
  }, [value])

  const submit = () => {
    const message = value.trim()
    if (!message || disabled) return
    onSend(message)
    setValue('')
  }

  return (
    <div className={`mx-auto w-full ${compact ? 'max-w-2xl' : 'max-w-3xl'}`}>
      <div className="rounded-[20px] border border-neutral-200 bg-white p-2 shadow-[0_8px_35px_rgba(35,42,37,0.08)] transition focus-within:border-[#9cad9f] focus-within:shadow-[0_10px_40px_rgba(50,75,64,0.12)]">
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          disabled={disabled}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); submit() }
          }}
          placeholder="Ask anything, or share what's on your mind…"
          className="block max-h-40 min-h-[48px] w-full resize-none bg-transparent px-3 py-3 text-[15px] leading-6 text-ink outline-none placeholder:text-neutral-400 disabled:cursor-wait"
        />
        <div className="flex items-center justify-between px-1 pb-1">
          <button type="button" className="rounded-xl p-2.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700" aria-label="Attach a file"><Paperclip size={18} /></button>
          <div className="flex items-center gap-3">
            <span className="hidden text-[11px] text-neutral-400 sm:inline">Shift + Enter for a new line</span>
            <button type="button" onClick={submit} disabled={!value.trim() || disabled} className="grid h-9 w-9 place-items-center rounded-xl bg-sage text-white transition hover:bg-[#39564a] disabled:bg-neutral-200 disabled:text-neutral-400" aria-label="Send message"><ArrowUp size={18} strokeWidth={2.5} /></button>
          </div>
        </div>
      </div>
      {!compact && <p className="mt-3 text-center text-[11px] text-neutral-400">Alba can make mistakes. Check important information.</p>}
    </div>
  )
}
