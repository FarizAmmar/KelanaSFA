'use client'

import { useState } from 'react'

import { Pill } from '@/components/pill'
import { todayId, weekDays } from '@/lib/data'
import { formatCompactRupiah } from '@/lib/format'
import { cn } from '@/lib/utils'

export function WeekStripCard() {
  const [selectedId, setSelectedId] = useState(todayId)
  const activeDay = weekDays.find((day) => day.id === selectedId) ?? weekDays[0]
  const hasActivity = activeDay.visits > 0

  return (
    <section
      aria-labelledby="week-title"
      className="glass glass-edge rise flex h-full flex-col rounded-[30px] p-5 sm:p-6"
      style={{ animationDelay: '300ms' }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="week-title" className="text-base font-semibold tracking-[-0.02em]">
            Minggu ini
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">21 – 27 Desember</p>
        </div>
        <Pill tone="neutral">Minggu ke-4</Pill>
      </div>

      <div className="mt-5 flex items-end justify-between gap-2" role="group" aria-label="Pilih hari">
        {weekDays.map((day) => {
          const isSelected = day.id === selectedId
          return (
            <button
              key={day.id}
              type="button"
              onClick={() => setSelectedId(day.id)}
              aria-pressed={isSelected}
              aria-label={`${day.dayName} ${day.date} Desember, ${day.visits} kunjungan`}
              className="group flex min-w-0 flex-1 flex-col items-center gap-2 rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span
                className={cn(
                  'flex h-24 w-full flex-col items-center justify-between rounded-full px-1.5 py-3 transition duration-200',
                  isSelected
                    ? 'bg-primary/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_0_0_1px_rgba(10,111,224,0.28)]'
                    : 'bg-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_0_0_1px_rgba(11,14,20,0.045)] group-hover:bg-white/80',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-1.5 rounded-full',
                    day.visits === 0
                      ? 'bg-ink/10'
                      : day.state === 'today'
                        ? 'bg-primary'
                        : 'bg-ink/30',
                  )}
                />
                <span
                  className={cn(
                    'grid size-9 place-items-center rounded-full text-sm font-semibold tabular-nums transition duration-200',
                    isSelected
                      ? 'bg-primary text-primary-foreground shadow-[0_8px_16px_-8px_rgba(10,111,224,1)]'
                      : day.state === 'upcoming'
                        ? 'text-muted-foreground'
                        : 'text-foreground/80',
                  )}
                >
                  {day.date}
                </span>
              </span>
              <span
                className={cn(
                  'font-mono text-[11px] tracking-wide uppercase',
                  isSelected ? 'font-semibold text-primary-ink' : 'text-muted-foreground',
                )}
              >
                {day.label}
              </span>
            </button>
          )
        })}
      </div>

      <div className="card-inset mt-5 flex items-center justify-between gap-4 rounded-2xl px-4 py-3.5" aria-live="polite">
        <div className="min-w-0">
          <p className="text-sm font-semibold">
            {activeDay.dayName}, {activeDay.date} Desember
          </p>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            {hasActivity
              ? `${activeDay.visits} kunjungan · ${activeDay.orders} order`
              : activeDay.state === 'today'
                ? 'Belum ada kunjungan tercatat'
                : 'Belum ada jadwal kunjungan'}
          </p>
        </div>
        {hasActivity && (
          <div className="shrink-0 text-right">
            <p className="text-base font-semibold tracking-[-0.02em] tabular-nums">
              {formatCompactRupiah(activeDay.revenue)}
            </p>
            <p className="text-[11px] text-muted-foreground">omzet</p>
          </div>
        )}
      </div>
    </section>
  )
}
