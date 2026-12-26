import type { ReactNode } from 'react'

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
}) {
  return (
    <header className="rise mb-6 flex flex-col gap-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">{eyebrow}</p>
        )}
        <h1 className="mt-2.5 text-balance text-[32px] leading-[1.04] font-semibold tracking-[-0.04em] sm:text-[42px]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      {children && <div className="flex shrink-0 flex-wrap items-center gap-2">{children}</div>}
    </header>
  )
}
