import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export type Tone = 'blue' | 'green' | 'orange' | 'neutral'

const toneClass: Record<Tone, string> = {
  blue: 'bg-primary/10 text-primary-ink',
  green: 'bg-success/12 text-success-ink',
  orange: 'bg-warning/15 text-warning-ink',
  neutral: 'bg-ink/[0.06] text-muted-foreground',
}

export function Pill({
  tone = 'neutral',
  className,
  children,
}: {
  tone?: Tone
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[13px] leading-none font-semibold whitespace-nowrap',
        toneClass[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

export function Dot({ tone = 'green', pulse = false }: { tone?: Tone; pulse?: boolean }) {
  const dotClass: Record<Tone, string> = {
    blue: 'bg-primary',
    green: 'bg-success',
    orange: 'bg-warning',
    neutral: 'bg-muted-foreground',
  }

  return (
    <span className="relative flex size-2 shrink-0" aria-hidden="true">
      {pulse && <span className={cn('absolute inline-flex size-full animate-ping rounded-full opacity-60', dotClass[tone])} />}
      <span className={cn('relative inline-flex size-2 rounded-full', dotClass[tone])} />
    </span>
  )
}
