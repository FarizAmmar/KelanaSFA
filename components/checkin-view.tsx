'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check, Clock, MapPin, ShieldCheck, Timer } from 'lucide-react'

import { Dot, Pill } from '@/components/pill'
import { customers, routeStops, visitHistory } from '@/lib/data'
import type { VisitRecord } from '@/lib/data'
import { formatClock, formatDuration } from '@/lib/format'
import { cn } from '@/lib/utils'

const OUTLET_IDS = ['c1', 'c2', 'c3']
const outlets = customers.filter((customer) => OUTLET_IDS.includes(customer.id))

type Phase = 'idle' | 'active' | 'done'

function formatTime(timestamp: number) {
  return new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(timestamp)
}

export function CheckinView() {
  const [selectedId, setSelectedId] = useState('c2')
  const [phase, setPhase] = useState<Phase>('idle')
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [history, setHistory] = useState<VisitRecord[]>(visitHistory)
  const [lastVisit, setLastVisit] = useState<{ outlet: string; dateLabel: string; durationLabel: string } | null>(
    null,
  )

  const outlet = outlets.find((item) => item.id === selectedId) ?? outlets[0]

  useEffect(() => {
    if (phase !== 'active' || startedAt === null) return
    const tick = () => setElapsed(Math.floor((Date.now() - startedAt) / 1000))
    tick()
    const interval = window.setInterval(tick, 1000)
    return () => window.clearInterval(interval)
  }, [phase, startedAt])

  const mapSrc = useMemo(() => {
    const deltaLng = 0.0065
    const deltaLat = 0.0035
    const bbox = [
      outlet.lng - deltaLng,
      outlet.lat - deltaLat,
      outlet.lng + deltaLng,
      outlet.lat + deltaLat,
    ]
      .map((value) => value.toFixed(5))
      .join('%2C')

    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${outlet.lat.toFixed(5)}%2C${outlet.lng.toFixed(5)}`
  }, [outlet])

  const startVisit = () => {
    setStartedAt(Date.now())
    setElapsed(0)
    setLastVisit(null)
    setPhase('active')
  }

  const cancelVisit = () => {
    setPhase('idle')
    setStartedAt(null)
    setElapsed(0)
  }

  const finishVisit = () => {
    const now = Date.now()
    const start = startedAt ?? now
    const seconds = Math.floor((now - start) / 1000)
    const dateLabel = `Hari ini, ${formatTime(start)} – ${formatTime(now)}`
    const durationLabel = formatDuration(seconds)

    setHistory((previous) => [
      { id: `visit-${now}`, outlet: outlet.name, dateLabel, durationLabel, orderLabel: null },
      ...previous,
    ])
    setLastVisit({ outlet: outlet.name, dateLabel, durationLabel })
    setPhase('done')
  }

  const nextVisit = () => {
    const currentIndex = outlets.findIndex((item) => item.id === selectedId)
    setSelectedId(outlets[(currentIndex + 1) % outlets.length].id)
    setPhase('idle')
    setStartedAt(null)
    setElapsed(0)
    setLastVisit(null)
  }

  const statusPill =
    phase === 'idle'
      ? { tone: 'neutral' as const, label: 'Belum check-in' }
      : phase === 'active'
        ? { tone: 'green' as const, label: 'Sedang berkunjung' }
        : { tone: 'blue' as const, label: 'Kunjungan tercatat' }

  const completedStops = routeStops.filter((stop) => stop.state === 'done').length

  return (
    <div className="grid gap-4 xl:grid-cols-12">
      <section
        aria-labelledby="checkin-title"
        className="glass glass-edge rise flex flex-col rounded-[30px] p-5 sm:p-6 xl:col-span-7 3xl:col-span-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Kunjungan lapangan</p>
            <h2
              id="checkin-title"
              className="mt-2 text-[26px] leading-tight font-semibold tracking-[-0.035em] text-balance"
            >
              {outlet.name}
            </h2>
          </div>
          <Pill tone={statusPill.tone}>
            {phase === 'active' && <Dot tone="green" pulse />}
            {statusPill.label}
          </Pill>
        </div>

        {phase === 'idle' && (
          <div className="mt-5">
            <p id="outlet-picker-label" className="text-[13px] font-medium text-muted-foreground">
              Pilih outlet yang akan dikunjungi
            </p>
            <div
              className="mt-2.5 flex flex-wrap gap-1.5"
              role="group"
              aria-labelledby="outlet-picker-label"
            >
              {outlets.map((item) => {
                const active = item.id === selectedId
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={active}
                    className={cn('chip', active ? 'chip-active' : 'chip-idle')}
                  >
                    {item.name}
                    <span
                      className={cn(
                        'font-mono text-[11px]',
                        active ? 'text-primary-foreground/80' : 'text-muted-foreground',
                      )}
                    >
                      {item.distance}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="card-inset relative mt-4 min-h-[230px] flex-1 overflow-hidden rounded-[24px] sm:min-h-[280px]">
          <iframe
            key={outlet.id}
            title={`Peta lokasi ${outlet.name}`}
            src={mapSrc}
            loading="lazy"
            className="absolute inset-0 size-full border-0"
          />
          <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold shadow-[0_8px_20px_-10px_rgba(23,35,68,0.5)]">
            <MapPin className="size-3.5 text-primary-ink" aria-hidden="true" />
            {outlet.distance} dari lokasimu
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-1.5 px-1 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-1.5">
            <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            {outlet.address}, {outlet.area}
          </p>
          <p className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] tabular-nums">
            <ShieldCheck className="size-3.5 text-success-ink" aria-hidden="true" />
            GPS akurasi 8 m
          </p>
        </div>

        <div className="mt-5">
          {phase === 'idle' && (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-[13px] leading-relaxed text-muted-foreground">
                Check-in hanya aktif dalam radius 100 m dari outlet, jadi kunjungan tercatat dengan jujur.
              </p>
              <button type="button" onClick={startVisit} className="btn btn-success h-11 px-6 text-[15px]">
                <MapPin className="size-4.5" aria-hidden="true" />
                Check-in di lokasi
              </button>
            </div>
          )}

          {phase === 'active' && (
            <div className="card-inset flex flex-col gap-4 rounded-[24px] px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <span className="icon-tile bg-success/12 text-success-ink">
                  <Timer className="size-5" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[13px] text-muted-foreground">
                    Durasi kunjungan · mulai {startedAt ? formatTime(startedAt) : '—'}
                  </p>
                  <p className="font-mono text-[30px] leading-tight font-semibold tracking-[-0.02em] tabular-nums">
                    {formatClock(elapsed)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={cancelVisit} className="btn btn-glass h-11">
                  Batalkan
                </button>
                <button type="button" onClick={finishVisit} className="btn btn-primary h-11 px-5">
                  Check-out
                </button>
              </div>
            </div>
          )}

          {phase === 'done' && lastVisit && (
            <div className="card-inset rounded-[24px] px-4 py-4">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-success text-primary-foreground shadow-[0_10px_20px_-10px_rgba(22,163,74,0.9)]">
                  <Check className="size-5" strokeWidth={2.4} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-success-ink">Kunjungan tercatat</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                    {lastVisit.outlet} · {lastVisit.dateLabel} · durasi {lastVisit.durationLabel}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={nextVisit} className="btn btn-glass h-10">
                  Check-in outlet berikutnya
                </button>
                <Link href="/orders" className="btn btn-primary h-10">
                  Lihat orders
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="flex flex-col gap-4 xl:col-span-5 3xl:col-span-4">
        <section
          aria-labelledby="route-title"
          className="glass glass-edge rise rounded-[30px] p-5 sm:p-6"
          style={{ animationDelay: '80ms' }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id="route-title" className="text-base font-semibold tracking-[-0.02em]">
                Rute hari ini
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">Tebet · Pancoran</p>
            </div>
            <Pill tone="blue">
              {completedStops} dari {routeStops.length} selesai
            </Pill>
          </div>

          <ol className="mt-3 space-y-0.5">
            {routeStops.map((stop, index) => {
              const customer = customers.find((item) => item.id === stop.id)
              return (
                <li
                  key={stop.id}
                  className={cn(
                    'flex items-center gap-3 rounded-[20px] px-2 py-2.5',
                    stop.state === 'now' && 'card-inset',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-9 shrink-0 place-items-center rounded-full font-mono text-xs font-semibold',
                      stop.state === 'done'
                        ? 'bg-success/15 text-success-ink'
                        : stop.state === 'now'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-ink/[0.06] text-muted-foreground',
                    )}
                  >
                    {stop.state === 'done' ? (
                      <Check className="size-4" aria-hidden="true" />
                    ) : stop.state === 'now' ? (
                      <MapPin className="size-4" aria-hidden="true" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{stop.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {stop.state === 'done'
                        ? 'Selesai'
                        : stop.state === 'now'
                          ? 'Berikutnya · siap dikunjungi'
                          : 'Terjadwal'}
                      {customer ? ` · ${customer.distance}` : ''}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">{stop.time}</span>
                </li>
              )
            })}
          </ol>
        </section>

        <section
          aria-labelledby="history-title"
          className="glass glass-edge rise flex flex-1 flex-col rounded-[30px] p-5 sm:p-6"
          style={{ animationDelay: '160ms' }}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 id="history-title" className="text-base font-semibold tracking-[-0.02em]">
              Riwayat kunjungan
            </h2>
            <span className="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
              {history.length} catatan
            </span>
          </div>

          <ul className="mt-2 divide-y divide-ink/[0.06]">
            {history.slice(0, 6).map((visit) => {
              const fresh = visit.id.startsWith('visit-')
              return (
                <li key={visit.id} className="flex items-center gap-3 py-3">
                  <span
                    className={cn(
                      'grid size-9 shrink-0 place-items-center rounded-xl',
                      fresh ? 'bg-success/12 text-success-ink' : 'bg-ink/[0.05] text-foreground/70',
                    )}
                  >
                    <Clock className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{visit.outlet}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">{visit.dateLabel}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[13px] font-semibold tabular-nums">{visit.durationLabel}</p>
                    <p
                      className={cn(
                        'mt-0.5 max-w-[130px] truncate text-[11px]',
                        visit.orderLabel ? 'text-primary-ink' : 'text-muted-foreground',
                      )}
                    >
                      {visit.orderLabel ?? 'Tanpa order'}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </div>
  )
}
