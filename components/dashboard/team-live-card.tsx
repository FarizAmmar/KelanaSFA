import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { Avatar } from '@/components/avatar'
import { Dot, Pill } from '@/components/pill'

export function TeamLiveCard() {
  return (
    <section
      aria-labelledby="team-live-title"
      className="glass glass-edge rise flex h-full flex-col rounded-[30px] p-5 sm:p-6"
      style={{ animationDelay: '180ms' }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p id="team-live-title" className="text-sm font-medium text-muted-foreground">
            Tim lapangan
          </p>
          <p className="mt-1.5 flex items-center gap-2 text-lg font-semibold tracking-[-0.02em]">
            <Dot tone="green" pulse />6 sales aktif
          </p>
        </div>
        <Pill tone="green">Live</Pill>
      </div>

      <div className="card-inset mt-5 grid min-h-[176px] flex-1 place-items-center rounded-[24px] px-4 py-6">
        <div className="flex items-center">
          <Avatar
            src="/avatars/yoga.webp"
            alt="Yoga Pratama"
            size="lg"
            className="-mr-4 mt-7 ring-4 ring-white/90"
          />
          <Avatar
            src="/avatars/salsa.webp"
            alt="Salsabila Putri"
            size="xl"
            className="z-10 size-24 ring-4 ring-white/90"
          />
          <Avatar
            src="/avatars/bagas.webp"
            alt="Bagas Wirawan"
            size="lg"
            className="-ml-4 mt-7 ring-4 ring-white/90"
          />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <Avatar src="/avatars/dimas.webp" alt="" size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">Dimas Anggara</p>
          <p className="truncate text-xs text-muted-foreground">Check-in 5 mnt lalu · Warung Bu Sari</p>
        </div>
        <Link href="/sales" className="btn btn-success h-9 px-4">
          Lihat tim
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
