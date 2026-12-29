import Link from 'next/link'

import { CORE_MENUS, SFA_MENUS } from '@/lib/menu'
import { cn } from '@/lib/utils'

const MENUS = [...CORE_MENUS, ...SFA_MENUS.map((menu) => ({ ...menu, href: `/menu/${menu.slug}` }))]

export function MenuGrid() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="glass glass-edge mb-4 scroll-mt-28 rounded-[32px] p-4 sm:p-6 2xl:mb-5">
      <h2 id="menu-title" className="px-1 text-base font-semibold tracking-tight">Menu</h2>
      <ul className="mt-4 grid grid-cols-4 gap-x-2 gap-y-5 sm:grid-cols-5 md:grid-cols-7">
        {MENUS.map(({ href, label, icon: Icon, color }) => (
          <li key={href}>
            <Link href={href} className="group flex flex-col items-center gap-2 rounded-2xl text-center outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              <span className={cn('grid size-14 place-items-center rounded-[18px] bg-linear-to-b text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_10px_18px_-10px_rgba(15,23,42,0.55)] transition group-hover:brightness-110 group-active:scale-95', color)}>
                <Icon className="size-6" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="text-xs leading-tight font-medium">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
