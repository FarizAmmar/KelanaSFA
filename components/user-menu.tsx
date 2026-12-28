'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Check, ChevronDown, CircleHelp, Settings2, UserRound } from 'lucide-react'

import { Avatar } from '@/components/avatar'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { cn } from '@/lib/utils'

export function UserMenu({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative min-w-0">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Buka menu akun"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'group flex w-full items-center gap-3 rounded-[20px] p-2 text-left outline-none transition duration-200',
          'hover:bg-white/55 focus-visible:ring-2 focus-visible:ring-primary/60 active:scale-[0.99]',
          'dark:hover:bg-white/[0.06]',
          open && 'bg-white/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_0_0_1px_rgba(148,163,184,0.16)] dark:bg-white/[0.08]',
          compact && 'w-auto rounded-full p-0 hover:bg-transparent dark:hover:bg-transparent',
        )}
      >
        <Avatar src="/avatars/raka.webp" alt="Raka Prasetya" size="sm" />
        {!compact && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-foreground">Raka Prasetya</span>
              <span className="mt-0.5 block truncate text-xs text-muted-foreground">Sales Manager</span>
            </span>
            <ChevronDown className={cn('size-4 text-muted-foreground transition-transform duration-200', open && 'rotate-180')} />
          </>
        )}
        {compact && <ChevronDown className={cn('size-3.5 text-muted-foreground transition-transform duration-200', open && 'rotate-180')} />}
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Menu akun"
          className={cn(
            'glass glass-edge absolute z-[70] max-h-[min(520px,calc(100dvh-32px))] overflow-y-auto rounded-[26px] p-2.5',
            'animate-in fade-in slide-in-from-top-2 duration-200',
            compact
              ? 'right-0 mt-3 w-[min(304px,calc(100vw-24px))]'
              : 'left-0 right-0 bottom-[calc(100%+8px)] w-full',
          )}
        >
          <div className="flex items-center gap-3 rounded-[19px] bg-white/45 p-3 dark:bg-white/[0.045]">
            <Avatar src="/avatars/raka.webp" alt="Raka Prasetya" size="md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Raka Prasetya</p>
              <p className="truncate text-xs text-muted-foreground">raka@kelana.app</p>
            </div>
            <span className="grid size-7 place-items-center rounded-full bg-primary/12 text-primary-ink">
              <Check className="size-4" />
            </span>
          </div>

          <div className="my-2 h-px bg-border/80" />
          <Link
            href="/settings#account"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-foreground/85 transition hover:bg-white/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary dark:hover:bg-white/[0.07]"
          >
            <UserRound className="size-[17px] text-muted-foreground" />
            Profil & akun
          </Link>
          <Link
            href="/settings"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-foreground/85 transition hover:bg-white/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary dark:hover:bg-white/[0.07]"
          >
            <Settings2 className="size-[17px] text-muted-foreground" />
            Pengaturan
          </Link>
          <Link
            href="/settings#help"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-foreground/85 transition hover:bg-white/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary dark:hover:bg-white/[0.07]"
          >
            <CircleHelp className="size-[17px] text-muted-foreground" />
            Bantuan
          </Link>
          <div className="my-2 h-px bg-border/80" />
          <div className="flex items-center justify-between rounded-xl px-3 py-2">
            <span className="text-[13px] font-medium text-foreground/85">Tampilan</span>
            <ThemeToggle />
          </div>
        </div>
      )}
    </div>
  )
}
