export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className={`grid h-9 w-9 place-items-center rounded-xl ${light ? 'bg-white/15' : 'bg-sage'}`}>
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M7 18.7c3.2 1.8 7.6 1.4 10.3-1.3 2.8-2.8 3-7.2.8-10.3-1.2 3.3-3.8 5.9-7.2 7.2-1.3.5-2.6.7-3.9.7Z" fill="white"/>
          <path d="M9.2 20.7c2.5 1 5.4 1 8-.3" stroke="white" strokeWidth="1.7" strokeLinecap="round"/>
        </svg>
      </div>
      <span className={`font-display text-lg font-bold tracking-[-0.03em] ${light ? 'text-white' : 'text-ink'}`}>alba</span>
    </div>
  )
}
