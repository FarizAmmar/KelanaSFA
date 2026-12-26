'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { LoaderCircle } from 'lucide-react'

import { Dot, Pill } from '@/components/pill'
import { integrations } from '@/lib/data'
import type { Integration, IntegrationCategory } from '@/lib/data'
import { cn } from '@/lib/utils'

type CategoryFilter = 'Semua' | IntegrationCategory

const CATEGORIES: CategoryFilter[] = ['Semua', 'Komunikasi', 'Marketplace', 'Keuangan', 'Produktivitas']

function Switch({
  checked,
  onChange,
  label,
  pending = false,
}: {
  checked: boolean
  onChange: () => void
  label: string
  pending?: boolean
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      aria-busy={pending || undefined}
      disabled={pending}
      onClick={onChange}
      className={cn(
        'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        checked ? 'bg-success' : 'bg-ink/15',
      )}
    >
      <span
        className={cn(
          'grid size-6 place-items-center rounded-full bg-white shadow-[0_2px_6px_rgba(11,14,20,0.28)] transition-transform duration-200',
          checked && 'translate-x-5',
        )}
      >
        {pending && <LoaderCircle className="size-3.5 animate-spin text-muted-foreground" aria-hidden="true" />}
      </span>
    </button>
  )
}

export function IntegrationsView() {
  const [connected, setConnected] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(integrations.map((app) => [app.id, app.connected])),
  )
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [autoSync, setAutoSync] = useState(true)
  const [category, setCategory] = useState<CategoryFilter>('Semua')
  const timers = useRef<number[]>([])

  useEffect(() => {
    const active = timers.current
    return () => active.forEach((id) => window.clearTimeout(id))
  }, [])

  const toggle = (app: Integration) => {
    if (pendingId) return

    if (connected[app.id]) {
      setConnected((previous) => ({ ...previous, [app.id]: false }))
      return
    }

    setPendingId(app.id)
    const timer = window.setTimeout(() => {
      setConnected((previous) => ({ ...previous, [app.id]: true }))
      setPendingId(null)
    }, 900)
    timers.current.push(timer)
  }

  const connectedApps = useMemo(() => integrations.filter((app) => connected[app.id]), [connected])
  const connectedCount = connectedApps.length
  const remainingCount = integrations.length - connectedCount

  const counts = useMemo(() => {
    const base: Record<CategoryFilter, number> = {
      Semua: integrations.length,
      Komunikasi: 0,
      Marketplace: 0,
      Keuangan: 0,
      Produktivitas: 0,
    }
    for (const app of integrations) base[app.category] += 1
    return base
  }, [])

  const filtered = integrations.filter((app) => category === 'Semua' || app.category === category)

  return (
    <>
      <section
        aria-labelledby="integration-hero-title"
        className="glass glass-edge rise rounded-[30px] p-5 sm:p-7"
      >
        <div className="flex flex-col gap-7 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-xl">
            <Pill tone="blue">Pusat integrasi</Pill>
            <h2
              id="integration-hero-title"
              className="mt-4 text-[28px] leading-[1.08] font-semibold tracking-[-0.04em] text-balance sm:text-[34px]"
            >
              {connectedCount} dari {integrations.length} aplikasi sudah tersambung
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-pretty text-muted-foreground">
              Sambungkan tools yang sudah dipakai tim. Order, stok, dan data pelanggan mengalir dua arah tanpa
              input ulang.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {connectedApps.map((app) => (
                <span
                  key={app.id}
                  className="grid size-10 place-items-center rounded-xl bg-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(23,35,68,0.5)]"
                >
                  <Image src={app.logo} alt={app.name} width={22} height={22} className="size-5.5 object-contain" />
                </span>
              ))}
              <span className="ml-1 text-[13px] text-muted-foreground">
                {remainingCount > 0 ? `+ ${remainingCount} siap dihubungkan` : 'Semua aplikasi aktif'}
              </span>
            </div>
          </div>

          <div className="flex w-full max-w-md flex-col gap-3">
            <div className="card-inset flex items-center justify-between gap-4 rounded-[22px] px-4 py-4">
              <div>
                <p className="text-sm font-semibold">Sinkronisasi otomatis</p>
                <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
                  Tarik data baru setiap 5 menit
                </p>
              </div>
              <Switch
                checked={autoSync}
                onChange={() => setAutoSync((value) => !value)}
                label="Sinkronisasi otomatis"
              />
            </div>
            <div className="card-inset flex items-center gap-3 rounded-[22px] px-4 py-3.5 text-[13px]">
              <Dot tone="green" pulse />
              <span className="text-muted-foreground">
                Terakhir sinkron <span className="font-semibold text-foreground">2 menit lalu</span> · 128 record
              </span>
            </div>
          </div>
        </div>
      </section>

      <div
        className="glass-soft rise mt-3 flex items-center rounded-[24px] p-2.5 sm:mt-4 sm:rounded-[26px]"
        style={{ animationDelay: '80ms' }}
      >
        <div
          className="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto px-0.5"
          role="group"
          aria-label="Filter kategori integrasi"
        >
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn('chip', category === item ? 'chip-active' : 'chip-idle')}
            >
              {item}
              <span
                className={cn(
                  'font-mono text-[11px] tabular-nums',
                  category === item ? 'text-primary-foreground/80' : 'text-muted-foreground',
                )}
              >
                {counts[item]}
              </span>
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:gap-4 md:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4">
        {filtered.map((app, index) => {
          const isOn = Boolean(connected[app.id])
          const pending = pendingId === app.id

          return (
            <li
              key={app.id}
              className="glass rise flex flex-col rounded-[26px] p-4 sm:rounded-[28px] sm:p-5"
              style={{ animationDelay: `${60 + Math.min(index, 8) * 45}ms` }}
            >
              <div className="flex items-start gap-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_18px_-12px_rgba(23,35,68,0.5)]">
                  <Image src={app.logo} alt="" width={30} height={30} className="size-7 object-contain" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-semibold tracking-[-0.01em]">{app.name}</h3>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                    {app.category}
                  </p>
                </div>
                <Switch
                  checked={isOn}
                  pending={pending}
                  onChange={() => toggle(app)}
                  label={`${isOn ? 'Putuskan' : 'Hubungkan'} ${app.name}`}
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{app.description}</p>

              <div
                aria-live="polite"
                className="mt-4 flex items-center gap-2 border-t border-ink/[0.06] pt-4 text-[13px]"
              >
                {pending ? (
                  <span className="flex items-center gap-2 font-medium text-primary-ink">
                    <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                    Menghubungkan…
                  </span>
                ) : isOn ? (
                  <>
                    <Dot tone="green" />
                    <span className="shrink-0 font-semibold text-success-ink">Terhubung</span>
                    <span className="truncate text-muted-foreground">
                      · {app.connectedDetail || 'Sinkron otomatis aktif'}
                    </span>
                  </>
                ) : (
                  <>
                    <Dot tone="neutral" />
                    <span className="text-muted-foreground">Belum terhubung</span>
                  </>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
