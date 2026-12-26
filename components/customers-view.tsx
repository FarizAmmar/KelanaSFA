'use client'

import { useMemo, useState } from 'react'
import { MapPin, Store } from 'lucide-react'

import { AnimatedList } from '@/components/animated-list'
import { EmptyState } from '@/components/empty-state'
import { SearchInput } from '@/components/search-input'
import { Pill } from '@/components/pill'
import { customers } from '@/lib/data'
import type { CustomerType } from '@/lib/data'
import { formatCompactRupiah } from '@/lib/format'
import { customerStatusMeta } from '@/lib/status'
import { cn } from '@/lib/utils'

type TypeFilter = 'Semua' | CustomerType

const TYPES: TypeFilter[] = ['Semua', 'Warung', 'Toko', 'Minimarket', 'Kafe', 'Grosir']

const typeTile: Record<CustomerType, string> = {
  Warung: 'bg-primary/10 text-primary-ink',
  Toko: 'bg-ink/[0.06] text-foreground/75',
  Minimarket: 'bg-success/12 text-success-ink',
  Kafe: 'bg-warning/15 text-warning-ink',
  Grosir: 'bg-primary/10 text-primary-ink',
}

export function CustomersView() {
  const [type, setType] = useState<TypeFilter>('Semua')
  const [query, setQuery] = useState('')

  const counts = useMemo(() => {
    const base: Record<TypeFilter, number> = { Semua: customers.length, Warung: 0, Toko: 0, Minimarket: 0, Kafe: 0, Grosir: 0 }
    for (const customer of customers) base[customer.type] += 1
    return base
  }, [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return customers.filter((customer) => {
      const matchesType = type === 'Semua' || customer.type === type
      if (!matchesType) return false
      if (!needle) return true
      return [customer.name, customer.owner, customer.area, customer.address].some((field) =>
        field.toLowerCase().includes(needle),
      )
    })
  }, [type, query])

  const activeCount = customers.filter((customer) => customer.status === 'aktif').length
  const needVisitCount = customers.filter((customer) => customer.status === 'perlu-kunjungan').length
  const newCount = customers.filter((customer) => customer.status === 'baru').length
  const totalOutstanding = customers.reduce((sum, customer) => sum + customer.outstanding, 0)

  const stats = [
    { label: 'Outlet terdaftar', value: String(customers.length), sub: `${newCount} prospek baru`, warn: false },
    { label: 'Aktif minggu ini', value: String(activeCount), sub: 'Dikunjungi minimal sekali', warn: false },
    { label: 'Perlu kunjungan', value: String(needVisitCount), sub: 'Belum dikunjungi 2+ hari', warn: true },
    { label: 'Total piutang', value: formatCompactRupiah(totalOutstanding), sub: 'Jatuh tempo 14 hari', warn: true },
  ]

  const resetFilters = () => {
    setType('Semua')
    setQuery('')
  }

  return (
    <>
      <section
        aria-label="Ringkasan pelanggan"
        className="glass glass-edge rise grid grid-cols-2 gap-2.5 rounded-[28px] p-3 sm:gap-3 sm:rounded-[30px] sm:p-5 xl:grid-cols-4"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="card-inset rounded-[20px] p-3.5 sm:rounded-[22px] sm:p-4">
            <p className="text-[12px] font-medium text-muted-foreground sm:text-[13px]">{stat.label}</p>
            <p
              className={cn(
                'mt-1.5 text-[21px] leading-none font-semibold tracking-[-0.04em] tabular-nums sm:mt-2 sm:text-[26px]',
                stat.warn && stat.value !== '0' && 'text-warning-ink',
              )}
            >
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
          className="no-scrollbar flex gap-1.5 overflow-x-auto px-0.5"
          role="group"
          aria-label="Filter tipe pelanggan"
        >
          {TYPES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setType(item)}
              aria-pressed={type === item}
              className={cn('chip', type === item ? 'chip-active' : 'chip-idle')}
            >
              {item}
              <span
                className={cn(
                  'font-mono text-[11px] tabular-nums',
                  type === item ? 'text-primary-foreground/80' : 'text-muted-foreground',
                )}
              >
                {counts[item]}
              </span>
            </button>
          ))}
        </div>

        <div className="relative md:w-64 lg:w-72">
          <label htmlFor="customer-search" className="sr-only">
            Cari nama outlet, pemilik, atau area
          </label>
          <SearchInput id="customer-search" value={query} onValueChange={setQuery} placeholder="Cari outlet atau area" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Store} title="Outlet tidak ditemukan" description="Coba kata kunci lain atau pilih semua tipe outlet.">
          <button type="button" onClick={resetFilters} className="btn btn-glass mt-1 h-9 px-4">
            Reset filter
          </button>
        </EmptyState>
      ) : (
        <AnimatedList animationKey={`${type}|${query}`} className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:gap-4 md:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4">
          {filtered.map((customer, index) => {
            const meta = customerStatusMeta[customer.status]

            return (
              <li
                key={customer.id}
                className="glass rise flex flex-col rounded-[28px] p-4 sm:rounded-[30px] sm:p-5"
                style={{ animationDelay: `${60 + Math.min(index, 8) * 45}ms` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={cn('icon-tile', typeTile[customer.type])}>
                    <Store className="size-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <Pill tone={meta.tone}>{meta.label}</Pill>
                </div>

                <h3 className="mt-4 text-[19px] leading-tight font-semibold tracking-[-0.025em] text-balance">
                  {customer.name}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {customer.type} · {customer.owner}
                </p>
                <p className="mt-1.5 flex items-start gap-1.5 text-[13px] leading-relaxed text-muted-foreground">
                  <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  {customer.address}, {customer.area}
                </p>

                <dl className="card-inset mt-auto grid grid-cols-3 gap-2 rounded-[20px] px-3.5 py-3.5">
                  <div>
                    <dt className="text-[11px] text-muted-foreground">Kunjungan</dt>
                    <dd className="mt-1 text-[13px] leading-snug font-semibold">{customer.lastVisit}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-muted-foreground">Order</dt>
                    <dd className="mt-1 text-[15px] leading-snug font-semibold tabular-nums">{customer.orders}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-muted-foreground">Piutang</dt>
                    <dd
                      className={cn(
                        'mt-1 text-[13px] leading-snug font-semibold tabular-nums',
                        customer.outstanding > 0 ? 'text-warning-ink' : 'text-success-ink',
                      )}
                    >
                      {customer.outstanding > 0 ? formatCompactRupiah(customer.outstanding) : 'Lunas'}
                    </dd>
                  </div>
                </dl>

                <p className="mt-3 px-1 font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                  {customer.distance} dari posisi terakhir
                </p>
                <span className="sr-only">{customer.name}</span>
              </li>
            )
          })}
        </AnimatedList>
      )}

      <div className="mt-5 flex justify-center">
        <p className="text-[13px] text-muted-foreground">
          Menampilkan <span className="font-semibold text-foreground">{filtered.length}</span> dari {customers.length}{' '}
          outlet
        </p>
      </div>
    </>
  )
}
