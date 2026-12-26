'use client'

import { useMemo, useState } from 'react'
import { MapPin, Receipt, ShoppingBag, Wallet } from 'lucide-react'

import { Avatar } from '@/components/avatar'
import { PageHeader } from '@/components/page-header'
import { Pill } from '@/components/pill'
import type { Tone } from '@/components/pill'
import { areaShare, team, teamDailyRevenue } from '@/lib/data'
import type { Period } from '@/lib/data'
import { formatCompactRupiah, formatDecimal, formatNumber, formatRupiah } from '@/lib/format'
import { cn } from '@/lib/utils'

const PERIODS: { id: Period; label: string; targetFactor: number }[] = [
  { id: 'today', label: 'Hari ini', targetFactor: 0.05 },
  { id: 'week', label: 'Minggu ini', targetFactor: 0.24 },
  { id: 'month', label: 'Bulan ini', targetFactor: 1 },
]

const WEEK_REVENUE_TOTAL = teamDailyRevenue.reduce((sum, day) => sum + day.value, 0)
const AREA_TOTAL = areaShare.reduce((sum, area) => sum + area.value, 0)
const DAILY_MAX = Math.max(...teamDailyRevenue.map((day) => day.value))

export function SalesView() {
  const [period, setPeriod] = useState<Period>('month')
  const activePeriod = PERIODS.find((item) => item.id === period) ?? PERIODS[PERIODS.length - 1]

  const ranking = useMemo(() => {
    return team
      .map((rep) => {
        const revenue = rep.revenue[period]
        const target = rep.targetMonth * activePeriod.targetFactor
        return { rep, revenue, target, percent: (revenue / target) * 100 }
      })
      .sort((a, b) => b.revenue - a.revenue)
  }, [period, activePeriod.targetFactor])

  const totalRevenue = ranking.reduce((sum, row) => sum + row.revenue, 0)
  const totalTarget = ranking.reduce((sum, row) => sum + row.target, 0)
  const totalOrders = team.reduce((sum, rep) => sum + rep.orders[period], 0)
  const totalVisits = team.reduce((sum, rep) => sum + rep.visits[period], 0)
  const totalPercent = (totalRevenue / totalTarget) * 100
  const avgOrder = totalOrders > 0 ? totalRevenue / totalOrders : 0

  const stats: { label: string; value: string; sub: string; icon: typeof Wallet; tone: Tone }[] = [
    {
      label: 'Omzet tim',
      value: formatCompactRupiah(totalRevenue),
      sub: `${Math.round(totalPercent)}% dari target ${formatCompactRupiah(totalTarget)}`,
      icon: Wallet,
      tone: 'blue',
    },
    {
      label: 'Order tercatat',
      value: formatNumber(totalOrders),
      sub: `${formatDecimal(totalOrders / team.length)} order per sales`,
      icon: ShoppingBag,
      tone: 'green',
    },
    {
      label: 'Kunjungan selesai',
      value: formatNumber(totalVisits),
      sub: `${formatDecimal(totalVisits / team.length)} kunjungan per sales`,
      icon: MapPin,
      tone: 'orange',
    },
    {
      label: 'Rata-rata per order',
      value: formatRupiah(Math.round(avgOrder / 1000) * 1000),
      sub: `Dari ${formatNumber(totalOrders)} order`,
      icon: Receipt,
      tone: 'neutral',
    },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Tim & sistem · Performa"
        title="Sales"
        description="Pantau omzet, kunjungan, dan progres target tiap sales lapangan. Ganti periode untuk melihat angka harian, mingguan, atau bulanan."
      >
        <div
          className="glass-soft flex items-center gap-1 rounded-full p-1"
          role="group"
          aria-label="Pilih periode laporan"
        >
          {PERIODS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPeriod(item.id)}
              aria-pressed={period === item.id}
              className={cn(
                'h-9 rounded-full px-4 text-[13px] font-semibold whitespace-nowrap transition outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                period === item.id
                  ? 'bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_18px_-10px_rgba(10,111,224,1)]'
                  : 'text-foreground/70 hover:bg-white/70 hover:text-foreground',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </PageHeader>

      <section
        aria-label="Ringkasan performa tim"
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

      <div className="mt-4 grid gap-4 xl:grid-cols-12">
        <section
          aria-labelledby="leaderboard-title"
          className="glass glass-edge rise rounded-[30px] p-5 sm:p-6 xl:col-span-8"
          style={{ animationDelay: '80ms' }}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 id="leaderboard-title" className="text-base font-semibold tracking-[-0.02em]">
                Papan peringkat tim
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Diurutkan dari omzet periode {activePeriod.label.toLowerCase()}
              </p>
            </div>
            <Pill tone="blue">{activePeriod.label}</Pill>
          </div>

          <ol className="mt-3 space-y-0.5">
            {ranking.map(({ rep, revenue, percent }, index) => (
              <li
                key={rep.id}
                className="flex items-center gap-3 rounded-[22px] px-2 py-3 transition hover:bg-ink/[0.025] sm:gap-4"
              >
                <span
                  className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-full font-mono text-xs font-semibold',
                    index === 0
                      ? 'bg-primary text-primary-foreground'
                      : index < 3
                        ? 'bg-primary/10 text-primary-ink'
                        : 'bg-ink/[0.05] text-muted-foreground',
                  )}
                >
                  {index + 1}
                </span>
                <Avatar src={rep.avatar} alt="" size="md" className="hidden sm:inline-flex" />

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-sm font-semibold">{rep.name}</p>
                    <p className="shrink-0 text-sm font-semibold tabular-nums">{formatCompactRupiah(revenue)}</p>
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="truncate">{rep.area}</span>
                    <span className="shrink-0 tabular-nums">{Math.round(percent)}% dari target</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/[0.07]">
                    <div
                      className={cn(
                        'h-full rounded-full',
                        percent >= 85 ? 'bg-success' : percent >= 70 ? 'bg-primary' : 'bg-warning',
                      )}
                      style={{ width: `${Math.min(100, percent)}%` }}
                    />
                  </div>
                </div>

                <div className="hidden w-24 shrink-0 flex-col items-end gap-1.5 md:flex">
                  <div className="flex h-7 items-end gap-0.5" aria-hidden="true">
                    {rep.trend.map((value, trendIndex) => (
                      <span
                        key={trendIndex}
                        className={cn(
                          'w-1.5 rounded-full',
                          trendIndex === rep.trend.length - 1 ? 'bg-primary' : 'bg-primary/20',
                        )}
                        style={{ height: `${Math.max(18, value)}%` }}
                      />
                    ))}
                  </div>
                  <p className="font-mono text-[11px] whitespace-nowrap text-muted-foreground">
                    {rep.visits[period]} kunjungan
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="flex flex-col gap-4 xl:col-span-4">
          <section
            aria-labelledby="daily-revenue-title"
            className="glass glass-edge rise rounded-[30px] p-5 sm:p-6"
            style={{ animationDelay: '160ms' }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="daily-revenue-title" className="text-base font-semibold tracking-[-0.02em]">
                  Omzet harian tim
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">7 hari terakhir</p>
              </div>
              <Pill tone="blue">{formatCompactRupiah(WEEK_REVENUE_TOTAL * 1_000_000)}</Pill>
            </div>

            <div
              className="mt-5 flex h-36 items-end gap-2"
              role="img"
              aria-label="Grafik omzet harian tim selama tujuh hari terakhir, tertinggi hari Sabtu Rp 34 juta"
            >
              {teamDailyRevenue.map((day, index) => {
                const isToday = index === teamDailyRevenue.length - 1
                return (
                  <div key={day.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <div
                      className={cn(
                        'w-3 rounded-full',
                        isToday ? 'bg-primary shadow-[0_8px_16px_-8px_rgba(10,111,224,0.9)]' : 'bg-primary/20',
                      )}
                      style={{ height: `${(day.value / DAILY_MAX) * 82}%` }}
                    />
                    <span
                      className={cn(
                        'font-mono text-[11px] uppercase',
                        isToday ? 'font-semibold text-primary-ink' : 'text-muted-foreground',
                      )}
                    >
                      {day.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </section>

          <section
            aria-labelledby="area-title"
            className="glass glass-edge rise flex-1 rounded-[30px] p-5 sm:p-6"
            style={{ animationDelay: '240ms' }}
          >
            <div>
              <h2 id="area-title" className="text-base font-semibold tracking-[-0.02em]">
                Kontribusi area
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Omzet bulan ini · {formatCompactRupiah(AREA_TOTAL)}
              </p>
            </div>
            <ul className="mt-4 space-y-4">
              {areaShare.map((item) => (
                <li key={item.area}>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-medium">{item.area}</span>
                    <span className="text-muted-foreground tabular-nums">
                      <span className="font-semibold text-foreground">{item.share}%</span> ·{' '}
                      {formatCompactRupiah(item.value)}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/[0.07]">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${item.share}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  )
}
