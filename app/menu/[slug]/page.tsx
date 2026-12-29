import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { PageHeader } from '@/components/page-header'
import { Pill } from '@/components/pill'
import { SFA_MENUS } from '@/lib/menu'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return SFA_MENUS.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return { title: SFA_MENUS.find((menu) => menu.slug === slug)?.label }
}

export default async function SfaMenuPage({ params }: Props) {
  const { slug } = await params
  const menu = SFA_MENUS.find((item) => item.slug === slug)
  if (!menu) notFound()
  const Icon = menu.icon

  return (
    <div className="rise">
      <PageHeader title={menu.label} description={menu.description} />
      <ul className="glass glass-edge divide-y divide-border rounded-[28px] px-4 sm:px-6">
        {menu.items.map((item) => (
          <li key={item.title} className="flex items-center gap-3 py-4">
            <span className="icon-tile"><Icon className="size-5" aria-hidden="true" /></span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
            </div>
            <Pill tone={item.tone}>{item.status}</Pill>
          </li>
        ))}
      </ul>
    </div>
  )
}
