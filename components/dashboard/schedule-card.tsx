import Link from 'next/link'
import { ArrowUpRight, CalendarDays } from 'lucide-react'

import { Avatar } from '@/components/avatar'
import { Dot } from '@/components/pill'
import type { Tone } from '@/components/pill'

const stops: {
  id: string
  name: string
  area: string
  time: string
  state: 'done' | 'now' | 'next'
}[] = [
  { id: 'c1', name: 'Warung Bu Sari', area: 'Tebet', time: '08.15', state: 'done' },
  { id: 'c2', name: 'Toko Makmur Jaya', area: 'Pancoran', time: '09.45', state: 'now' },
  { id: 'c3', name: 'Kopi Senja Tebet', area: 'Tebet', time: '11.10', state: 'next' },
  { id: 'c7', name: 'Kafe Ruang Tengah', area: 'Pancoran', time: '13.30', state: 'next' },
  { id: 'c5', name: 'Grosir Sumber Rejeki', area: 'Cawang', time: '14.45', state: 'next' },
  { id: 'c6', name: 'Warung Pak Haji', area: 'Kalibata', time: '16.00', state: 'next' },
]

const stateMeta: Record<(typeof stops)[number]['state'], { label: string; tone: Tone }> = {
  done: { label: 'Selesai', tone: 'green' },
  now: { label: 'Sekarang', tone: 'blue' },
  next: { label: 'Berikutnya', tone: 'neutral' },
}

export function ScheduleCard() {
  return (
    <section
      aria-labelledby="schedule-title"
      className="glass glass-edge rise flex h-full flex-col rounded-[30px] p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Rencana kunjungan</p>
          <h2
            id="schedule-title"
            className="mt-3 text-[28px] leading-none font-semibold tracking-[-0.035em] tabular-nums"
          >
            08.00 – 16.30
          </h2>
          <p className="mt-2.5 text-sm text-muted-foreground">6 outlet · rute Tebet &amp; Pancoran</p>
        </div>
        <span className="icon-tile bg-primary/10 text-primary-ink">
          <CalendarDays className="size-5" strokeWidth={1.9} aria-hidden="true" />
        </span>
      </div>

      <p className="mt-4 max-w-[36ch] text-[13px] leading-relaxed text-pretty text-muted-foreground">
        Rute diurutkan dari posisi terakhir. Dua outlet perlu penagihan sebelum tutup buku.
      </p>

      <ol className="card-inset mt-5 flex flex-1 flex-col justify-center gap-0.5 rounded-[22px] p-2">
        {stops.map((stop) => {
          const meta = stateMeta[stop.state]
          return (
            <li key={stop.id} className="flex flex-1 items-center gap-3 rounded-2xl px-3 py-1.5">
              <Dot tone={meta.tone} pulse={stop.state === 'now'} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{stop.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {stop.area} · {meta.label}
                </p>
              </div>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">{stop.time}</span>
            </li>
          )
        })}
      </ol>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
        <div className="flex items-center">
          <Avatar src="/avatars/salsa.webp" alt="" size="sm" />
          <Avatar src="/avatars/dimas.webp" alt="" size="sm" className="-ml-3" />
          <span className="ml-2.5 text-xs leading-tight text-muted-foreground">
            Rute dibagi
            <br />
            ke 2 sales
          </span>
        </div>
        <Link href="/checkin" className="btn btn-primary h-9 px-4">
          Mulai rute
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
