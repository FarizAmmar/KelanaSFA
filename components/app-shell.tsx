'use client'

import Link, { useLinkStatus } from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentType, ReactNode } from 'react'
import { Bell, LayoutGrid, MapPin, Package, Plug, ShoppingBag, Store, TrendingUp } from 'lucide-react'

import { UserMenu } from '@/components/user-menu'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { Brand } from '@/components/brand'
import { SFA_MENUS } from '@/lib/menu'
import { cn } from '@/lib/utils'

type IconType = ComponentType<{ className?: string; strokeWidth?: number }>

type NavItem = {
  href: string
  label: string
  icon: IconType
  badge?: string
}

const NAV_SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Operasional',
    items: [
      { href: '/', label: 'Dashboard', icon: LayoutGrid },
      { href: '/orders', label: 'Orders', icon: ShoppingBag, badge: '3' },
      { href: '/products', label: 'Products', icon: Package },
      { href: '/customers', label: 'Customers', icon: Store },
      { href: '/checkin', label: 'Check-in', icon: MapPin },
    ],
  },
  {
    title: 'Aktivitas SFA',
    items: SFA_MENUS.map(({ slug, label, icon }) => ({ href: `/menu/${slug}`, label, icon })),
  },
  {
    title: 'Tim & sistem',
    items: [
      { href: '/sales', label: 'Sales', icon: TrendingUp },
      { href: '/integrations', label: 'Integrations', icon: Plug },
    ],
  },
]

const TABS: NavItem[] = [
  { href: '/', label: 'Beranda', icon: LayoutGrid },
  { href: '/checkin', label: 'Check-in', icon: MapPin },
  { href: '/orders', label: 'Order', icon: ShoppingBag },
  { href: '/customers', label: 'Outlet', icon: Store },
  { href: '/sales', label: 'Sales', icon: TrendingUp },
]

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

function PendingVeil() {
  const { pending } = useLinkStatus()

  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] bg-ink/[0.07] opacity-0 transition-opacity duration-150',
        pending && 'animate-pulse opacity-100',
      )}
    />
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  if (pathname === '/login' || pathname === '/signup') return <>{children}</>

  return (
    <div className="relative z-10 min-h-dvh lg:pl-[296px]">
      <aside className="fixed top-5 bottom-5 left-5 z-30 hidden w-[260px] lg:block" aria-label="Sidebar">
        <div className="glass glass-edge flex h-full flex-col rounded-[32px] p-4">
          <div className="px-2 pt-2 pb-6">
            <div className="flex items-center justify-between gap-2 px-2 pt-2 pb-6">
              <Brand />
              <ThemeToggle />
            </div>
          </div>

          <nav aria-label="Navigasi utama" className="no-scrollbar flex-1 space-y-7 overflow-y-auto">
            {NAV_SECTIONS.map((section) => (
              <div key={section.title}>
                <p className="px-3 pb-2 font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                  {section.title}
                </p>
                <ul className="space-y-1">
                  {section.items.map((item) => {
                    const active = isActive(pathname, item.href)
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                            active
                              ? 'bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_14px_26px_-16px_rgba(29,91,234,0.72)]'
                              : 'text-foreground/70 hover:bg-ink/[0.05] hover:text-foreground',
                          )}
                        >
                          <item.icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
                          <span className="flex-1">{item.label}</span>
                          {item.badge && (
                            <span
                              className={cn(
                                'grid h-5 min-w-5 place-items-center rounded-full px-1.5 font-mono text-[11px] font-semibold',
                                active ? 'bg-white/25 text-primary-foreground' : 'bg-primary/10 text-primary-ink',
                              )}
                            >
                              {item.badge}
                              <span className="sr-only"> order baru</span>
                            </span>
                          )}
                          <PendingVeil />
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-5 space-y-3">
            <div className="card-inset rounded-2xl p-3.5">
              <p className="flex items-center gap-2 text-[13px] font-semibold">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-success" />
                </span>
                Semua sistem sinkron
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Terakhir 2 menit lalu · 4 integrasi aktif
              </p>
            </div>
            <UserMenu />
          </div>
        </div>
      </aside>

      <div className="sticky top-0 z-40 bg-linear-to-b from-background via-background/85 to-transparent px-3 pt-3 pb-2 lg:hidden">
        <div className="glass glass-edge rounded-[26px] px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <Brand compact />
            <div className="flex items-center gap-2">
              <span className="relative grid size-9 place-items-center rounded-full bg-card/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_0_0_1px_rgba(11,14,20,0.05)]">
                <Bell className="size-4" aria-hidden="true" />
                <span className="absolute top-2 right-2 size-1.5 rounded-full bg-warning" aria-hidden="true" />
                <span className="sr-only">2 notifikasi</span>
              </span>
              <ThemeToggle />
              <UserMenu compact />
            </div>
          </div>

        </div>
      </div>

      <nav
        aria-label="Navigasi utama"
        className="glass glass-edge !fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom,0px))] z-40 mx-auto flex max-w-md rounded-[30px] p-1.5 lg:hidden"
      >
        {TABS.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'relative flex flex-1 flex-col items-center gap-1 rounded-3xl py-2 text-[11px] font-semibold outline-none focus-visible:outline-2 focus-visible:outline-primary',
                active ? 'bg-primary/12 text-primary-ink' : 'text-muted-foreground',
              )}
            >
              <item.icon className="size-5" strokeWidth={2} aria-hidden="true" />
              {item.label}
              <PendingVeil />
            </Link>
          )
        })}
      </nav>

      <main className="mx-auto w-full max-w-[1640px] px-4 pt-2 pb-32 sm:px-6 lg:px-8 lg:pt-8 lg:pb-20 xl:px-10 3xl:max-w-[1960px]">
        {children}
      </main>
    </div>
  )
}
