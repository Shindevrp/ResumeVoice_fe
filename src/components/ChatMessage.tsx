import { Bot, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import type { Message } from '../lib/api'

export function ChatMessage({ message }: { message: Message }) {
  const [copied, setCopied] = useState(false)
  const isUser = message.type === 'user'

  const copy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  if (isUser) {
    return (
      <div className="message-enter flex justify-end py-4">
        <div className="max-w-[82%] rounded-[20px] rounded-br-md bg-[#e4ebe6] px-5 py-3.5 text-[15px] leading-7 text-[#24352d] sm:max-w-[70%]">{message.content}</div>
      </div>
    )
  }

  return (
    <div className="message-enter flex gap-3 py-5 sm:gap-4">
      <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-sage text-white"><Bot size={16} /></div>
      <div className="min-w-0 flex-1">
        <div className="whitespace-pre-wrap text-[15px] leading-7 text-neutral-700">{message.content}</div>
        <button onClick={copy} className="mt-3 flex items-center gap-1.5 rounded-md px-1 py-1 text-xs text-neutral-400 hover:text-neutral-700">
          {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}
