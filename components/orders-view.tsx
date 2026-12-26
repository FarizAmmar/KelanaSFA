'use client'

import { useMemo, useState } from 'react'
import { CheckCheck, ChevronDown, Navigation, Search, Timer, Wallet } from 'lucide-react'

import { Avatar } from '@/components/avatar'
import { SearchInput } from '@/components/search-input'
import { Pill } from '@/components/pill'
import type { Tone } from '@/components/pill'
import { orderTotal, orderUnits, orders, repById } from '@/lib/data'
import type { OrderStatus } from '@/lib/data'
import { formatCompactRupiah, formatRupiah } from '@/lib/format'
import { orderStatusMeta } from '@/lib/status'
import { cn } from '@/lib/utils'

type StatusFilter = 'semua' | OrderStatus

const STATUS_FILTERS: { id: StatusFilter; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'baru', label: 'Baru' },
  { id: 'diproses', label: 'Diproses' },
  { id: 'dikirim', label: 'Dikirim' },
  { id: 'selesai', label: 'Selesai' },
  { id: 'batal', label: 'Dibatalkan' },
]

export function OrdersView() {
  const [status, setStatus] = useState<StatusFilter>('semua')
  const [query, setQuery] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const counts = useMemo(() => {
    const base: Record<StatusFilter, number> = {
      semua: orders.length,
      baru: 0,
      diproses: 0,
      dikirim: 0,
      selesai: 0,
      batal: 0,
    }
    for (const order of orders) base[order.status] += 1
    return base
  }, [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return orders.filter((order) => {
      const matchesStatus = status === 'semua' || order.status === status
      if (!matchesStatus) return false
      if (!needle) return true
      const rep = repById[order.repId]
      return [order.id, order.customer, order.area, rep.name].some((field) =>
        field.toLowerCase().includes(needle),
      )
    })
  }, [status, query])

  const totalValue = orders.reduce((sum, order) => sum + orderTotal(order), 0)
  const pendingCount = counts.baru + counts.diproses

  const stats: { label: string; value: string; sub: string; icon: typeof Wallet; tone: Tone }[] = [
    {
      label: 'Nilai order',
      value: formatCompactRupiah(totalValue),
      sub: `${orders.length} order tercatat`,
      icon: Wallet,
      tone: 'blue',
    },
    {
      label: 'Perlu diproses',
      value: String(pendingCount),
      sub: `${counts.baru} baru · ${counts.diproses} diproses`,
      icon: Timer,
      tone: 'orange',
    },
    {
      label: 'Dalam pengiriman',
      value: String(counts.dikirim),
      sub: 'Estimasi tiba hari ini',
      icon: Navigation,
      tone: 'neutral',
    },
    {
      label: 'Selesai',
      value: String(counts.selesai),
      sub: counts.batal > 0 ? `${counts.batal} order dibatalkan` : 'Semua order tuntas',
      icon: CheckCheck,
      tone: 'green',
    },
  ]

  const resetFilters = () => {
    setStatus('semua')
    setQuery('')
  }

  return (
    <>
      <section
        aria-label="Ringkasan order"
        className="glass glass-edge rise grid grid-cols-2 gap-2.5 rounded-[28px] p-3 sm:gap-3 sm:rounded-[30px] sm:p-5 xl:grid-cols-4"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="card-inset rounded-[20px] p-3.5 sm:rounded-[22px] sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[12px] font-medium text-muted-foreground sm:text-[13px]">{stat.label}</p>
              <span
                className={cn(
                  'hidden size-8 shrink-0 place-items-center rounded-xl sm:grid sm:size-9',
                  stat.tone === 'blue' && 'bg-primary/10 text-primary-ink',
                  stat.tone === 'orange' && 'bg-warning/15 text-warning-ink',
                  stat.tone === 'green' && 'bg-success/12 text-success-ink',
                  stat.tone === 'neutral' && 'bg-ink/[0.06] text-foreground/70',
                )}
              >
                <stat.icon className="size-4.5" strokeWidth={1.9} aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2 text-[22px] leading-none font-semibold tracking-[-0.04em] tabular-nums sm:mt-3 sm:text-[28px]">
              {stat.value}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground sm:mt-2 sm:text-xs">{stat.sub}</p>
          </div>
        ))}
      </section>

      <div
        className="glass-soft rise mt-3 flex flex-col gap-3 rounded-[24px] p-2.5 sm:mt-4 sm:rounded-[26px] md:flex-row md:items-center md:justify-between"
        style={{ animationDelay: '80ms' }}
      >
        <div
          className="no-scrollbar -mx-0.5 flex gap-1.5 overflow-x-auto px-0.5"
          role="group"
          aria-label="Filter status order"
        >
          {STATUS_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStatus(item.id)}
              aria-pressed={status === item.id}
              className={cn('chip', status === item.id ? 'chip-active' : 'chip-idle')}
            >
              {item.label}
              <span
                className={cn(
                  'font-mono text-[11px] tabular-nums',
                  status === item.id ? 'text-primary-foreground/80' : 'text-muted-foreground',
                )}
              >
                {counts[item.id]}
              </span>
            </button>
          ))}
        </div>

        <div className="relative md:w-64 lg:w-72">
          <label htmlFor="order-search" className="sr-only">
            Cari order, pelanggan, atau sales
          </label>
          <SearchInput id="order-search" value={query} onValueChange={setQuery} placeholder="Cari order atau pelanggan" />
        </div>
      </div>

      <section
        aria-label="Daftar order"
        className="glass glass-edge rise mt-3 rounded-[28px] p-2 sm:mt-4 sm:rounded-[30px] sm:p-3"
        style={{ animationDelay: '200ms' }}
      >
        <p className="px-4 pt-3 pb-2 text-[13px] text-muted-foreground">
          Menampilkan <span className="font-semibold text-foreground">{filtered.length}</span> dari {orders.length}{' '}
          order · klik baris untuk melihat rincian
        </p>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
            <span className="icon-tile bg-ink/[0.05] text-muted-foreground">
              <Search className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-base font-semibold">Tidak ada order yang cocok</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Coba kata kunci lain atau kembalikan filter ke semua status.
              </p>
            </div>
            <button type="button" onClick={resetFilters} className="btn btn-glass mt-1 h-9 px-4">
              Reset filter
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-ink/[0.06]">
            {filtered.map((order) => {
              const rep = repById[order.repId]
              const meta = orderStatusMeta[order.status]
              const open = expandedId === order.id
              const panelId = `order-panel-${order.id}`

              return (
                <li key={order.id}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(open ? null : order.id)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className="flex w-full items-center gap-3 rounded-3xl px-3 py-4 text-left transition hover:bg-ink/[0.03] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:gap-4 sm:px-4"
                  >
                    <Avatar src={rep.avatar} alt="" size="md" className="hidden sm:inline-flex" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="truncate text-[15px] font-semibold">{order.customer}</span>
                        <span className="font-mono text-[11px] text-muted-foreground">{order.id}</span>
                      </div>
                      <p className="mt-1 truncate text-[13px] text-muted-foreground">
                        {rep.name.split(' ')[0]} · {order.area} · {order.time} · {orderUnits(order)} unit
                      </p>
                    </div>

                    <div className="hidden shrink-0 md:block">
                      <Pill tone={meta.tone}>{meta.label}</Pill>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-[15px] font-semibold tabular-nums">{formatRupiah(orderTotal(order))}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">{order.payment}</p>
                    </div>

                    <ChevronDown
                      className={cn(
                        'size-4 shrink-0 text-muted-foreground transition-transform duration-200',
                        open && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {open && (
                    <div id={panelId} className="card-inset mx-2 mb-3 rounded-[22px] px-4 py-4 sm:mx-4">
                      <div className="mb-3 flex flex-wrap items-center gap-2 md:hidden">
                        <Pill tone={meta.tone}>{meta.label}</Pill>
                        <span className="text-xs text-muted-foreground">{order.payment}</span>
                      </div>

                      <p className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                        Rincian item
                      </p>
                      <ul className="mt-1.5 divide-y divide-ink/[0.06]">
                        {order.items.map((item) => (
                          <li key={item.productId} className="flex items-center gap-3 py-2.5 text-sm">
                            <span className="min-w-0 flex-1 truncate">{item.name}</span>
                            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                              {item.qty} × {formatRupiah(item.price)}
                            </span>
                            <span className="w-24 shrink-0 text-right font-medium tabular-nums">
                              {formatRupiah(item.qty * item.price)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-1 flex items-center justify-between border-t border-ink/[0.06] pt-3 text-sm">
                        <span className="text-muted-foreground">
                          Total · {order.payment} · sales {rep.name}
                        </span>
                        <span className="font-semibold tabular-nums">{formatRupiah(orderTotal(order))}</span>
                      </div>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </>
  )
}
