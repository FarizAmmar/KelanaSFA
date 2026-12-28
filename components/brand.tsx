import { Navigation } from 'lucide-react'
import Link from 'next/link'

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      aria-label="Kelana — kembali ke dashboard"
    >
      <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-[14px] bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_20px_-10px_rgba(16,185,129,0.85)]">
        <span className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent" aria-hidden="true" />
        <Navigation className="relative size-5" strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[19px] font-semibold tracking-[-0.03em]">Kelana</span>
        {!compact && (
          <span className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Field Sales OS
          </span>
        )}
      </span>
    </Link>
  )
}
