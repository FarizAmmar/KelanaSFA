import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'

import { Pill } from '@/components/pill'
import { ordersTrend, team } from '@/lib/data'
import { formatCompactRupiah } from '@/lib/format'
import { cn } from '@/lib/utils'

export function OrdersTodayCard() {
  const max = Math.max(...ordersTrend.map((day) => day.value))
  const todayIndex = ordersTrend.length - 1

  return (
    <section
      aria-labelledby="orders-today-title"
      className="glass glass-edge rise flex h-full flex-col rounded-[30px] p-5 sm:p-6"
      style={{ animationDelay: '60ms' }}
    >
      <div className="flex items-start justify-between gap-3">
        <p id="orders-today-title" className="text-sm font-medium text-muted-foreground">
          Order hari ini
        </p>
        <Link
          href="/orders"
          aria-label="Buka halaman orders"
          className="grid size-10 place-items-center rounded-2xl bg-primary/10 text-primary-ink transition hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ShoppingBag className="size-5" strokeWidth={1.9} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-2 flex items-end gap-3">
        <p className="text-[56px] leading-[0.88] font-semibold tracking-[-0.055em] tabular-nums">24</p>
        <Pill tone="green" className="mb-2">
          +12%
        </Pill>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
        dari 21 order kemarin · <span className="font-medium text-foreground/80">Rp 41,2 jt</span> nilai order
      </p>

      <div className="mt-auto pt-7">
        <div
          className="flex h-20 items-end gap-1.5"
          role="img"
          aria-label="Grafik order tujuh hari terakhir, naik dari 11 menjadi 24 order"
        >
          {ordersTrend.map((day, index) => (
            <div key={day.label} className="flex h-full flex-1 items-end">
              <div
                className={cn(
                  'w-full rounded-full transition-colors',
                  index === todayIndex
                    ? 'bg-primary shadow-[0_8px_16px_-8px_rgba(16,185,129,0.75)]'
                    : 'bg-ink/[0.09]',
                )}
                style={{ height: `${(day.value / max) * 100}%` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex gap-1.5" aria-hidden="true">
          {ordersTrend.map((day, index) => (
            <span
              key={day.label}
              className={cn(
                'flex-1 text-center font-mono text-[11px] uppercase',
                index === todayIndex ? 'font-semibold text-primary-ink' : 'text-muted-foreground',
              )}
            >
              {day.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TargetCard() {
  const totalTarget = team.reduce((sum, rep) => sum + rep.targetMonth, 0)
  const totalAchieved = team.reduce((sum, rep) => sum + rep.revenue.month, 0)
  const percent = (totalAchieved / totalTarget) * 100
  const remainingWorkdays = 5
  const dailyNeed = (totalTarget - totalAchieved) / remainingWorkdays

  const radius = 52
  const circumference = 2 * Math.PI * radius
  const dash = (percent / 100) * circumference

  return (
    <section
      aria-labelledby="target-title"
      className="glass glass-edge rise flex h-full flex-col rounded-[30px] p-5 sm:p-6"
      style={{ animationDelay: '120ms' }}
    >
      <div className="flex items-start justify-between gap-3">
        <p id="target-title" className="text-sm font-medium text-muted-foreground">
          Target bulanan tim
        </p>
        <Pill tone="blue">Desember</Pill>
      </div>

      <div className="mt-4 flex flex-1 items-center gap-5">
        <div className="relative grid size-[132px] shrink-0 place-items-center">
          <svg
            viewBox="0 0 132 132"
            className="size-full -rotate-90"
            role="img"
            aria-label={`Target bulanan tercapai ${Math.round(percent)} persen`}
          >
            <circle cx="66" cy="66" r={radius} fill="none" strokeWidth="12" className="stroke-ink/[0.07]" />
            <circle
              cx="66"
              cy="66"
              r={radius}
              fill="none"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${circumference}`}
              className="stroke-primary"
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <p className="text-[34px] leading-none font-semibold tracking-[-0.045em] tabular-nums">
                {Math.round(percent)}%
              </p>
              <p className="mt-1 text-xs text-muted-foreground">tercapai</p>
            </div>
          </div>
        </div>

        <dl className="min-w-0 flex-1 space-y-3">
          <div>
            <dt className="text-xs text-muted-foreground">Tercapai</dt>
            <dd className="mt-0.5 text-xl font-semibold tracking-[-0.03em] tabular-nums">
              {formatCompactRupiah(totalAchieved)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Target</dt>
            <dd className="mt-0.5 text-sm font-medium text-foreground/80 tabular-nums">
              {formatCompactRupiah(totalTarget)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="card-inset mt-5 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
        <p className="text-[13px] text-muted-foreground">Sisa {remainingWorkdays} hari kerja</p>
        <p className="text-[13px] font-semibold text-primary-ink tabular-nums">
          Butuh {formatCompactRupiah(dailyNeed)}/hari
        </p>
      </div>
    </section>
  )
}
