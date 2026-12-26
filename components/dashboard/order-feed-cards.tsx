import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'

import { Avatar } from '@/components/avatar'
import { Pill } from '@/components/pill'
import { orderTotal, orders, repById, team } from '@/lib/data'
import { formatCompactRupiah } from '@/lib/format'
import { orderStatusMeta } from '@/lib/status'

const recentOrders = orders.slice(0, 3)

export function RecentOrdersCard() {
  return (
    <section
      aria-labelledby="recent-orders-title"
      className="glass glass-edge rise flex h-full flex-col rounded-[30px] p-5 sm:p-6"
      style={{ animationDelay: '240ms' }}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="recent-orders-title" className="text-base font-semibold tracking-[-0.02em]">
          Order terbaru
        </h2>
        <Link
          href="/orders"
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[13px] font-semibold text-primary-ink transition hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Lihat semua
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>

      <ul className="mt-3 flex flex-1 flex-col justify-center divide-y divide-ink/[0.06]">
        {recentOrders.map((order) => {
          const rep = repById[order.repId]
          const meta = orderStatusMeta[order.status]

          return (
            <li key={order.id}>
              <Link
                href="/orders"
                className="flex items-center gap-3 rounded-2xl px-1.5 py-3 transition hover:bg-ink/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Avatar src={rep.avatar} alt={`Sales ${rep.name}`} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{order.customer}</p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                    {order.id} · {order.time}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <p className="text-sm font-semibold tabular-nums">{formatCompactRupiah(orderTotal(order))}</p>
                  <Pill tone={meta.tone} className="px-2 py-1 text-[11px]">
                    {meta.label}
                  </Pill>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export function TopVisitsCard() {
  const topReps = [...team].sort((a, b) => b.visits.today - a.visits.today).slice(0, 3)

  return (
    <section
      aria-labelledby="top-visits-title"
      className="glass glass-edge rise flex h-full flex-col rounded-[30px] p-5 sm:p-6"
      style={{ animationDelay: '360ms' }}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="top-visits-title" className="text-sm font-medium text-muted-foreground">
          Kunjungan terbanyak
        </h2>
        <span className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">Hari ini</span>
      </div>

      <ul className="mt-3 flex flex-1 flex-col justify-center gap-1">
        {topReps.map((rep, index) => (
          <li key={rep.id}>
            <Link
              href="/sales"
              className="flex items-center gap-3 rounded-2xl px-1.5 py-2.5 transition hover:bg-ink/[0.035] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Avatar src={rep.avatar} alt="" size="sm" />
              <span className="min-w-0 flex-1 truncate text-sm font-semibold">{rep.name}</span>
              <Pill tone={index === 0 ? 'blue' : index === 1 ? 'green' : 'orange'} className="px-2">
                {rep.visits.today}
                <span className="sr-only"> kunjungan hari ini</span>
              </Pill>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
