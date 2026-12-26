import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Dot, Pill } from '@/components/pill'
import { integrations } from '@/lib/data'

const connectedApps = integrations.filter((item) => item.connected)

export function IntegrationsCard() {
  const remaining = integrations.length - connectedApps.length

  return (
    <section
      aria-labelledby="integrations-card-title"
      className="glass glass-edge rise flex h-full flex-col rounded-[30px] p-5 sm:p-6"
      style={{ animationDelay: '420ms' }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="integrations-card-title" className="text-base font-semibold tracking-[-0.02em]">
            Integrasi
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {connectedApps.length} dari {integrations.length} aplikasi aktif
          </p>
        </div>
        <Pill tone="green">
          <Dot tone="green" />
          Sinkron
        </Pill>
      </div>

      <div className="card-inset mt-4 flex items-center gap-2.5 rounded-2xl p-3">
        {connectedApps.map((app) => (
          <span
            key={app.id}
            className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_14px_-10px_rgba(23,35,68,0.45)]"
          >
            <Image src={app.logo} alt={app.name} width={26} height={26} className="size-6 object-contain" />
          </span>
        ))}
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ink/[0.05] font-mono text-xs font-semibold text-muted-foreground">
          +{remaining}
        </span>
      </div>

      <p className="mt-4 text-[13px] leading-relaxed text-pretty text-muted-foreground">
        Order, invoice, dan laporan mengalir ke Accurate, Shopify, WhatsApp, dan Google Sheets tanpa input
        ulang.
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <p className="text-[13px] leading-snug text-muted-foreground">Terakhir sinkron 2 mnt lalu</p>
        <Link href="/integrations" className="btn btn-glass h-9 px-4">
          Atur
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
