'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Check, Minus, Plus, Search, X } from 'lucide-react'

import { AnimatedList } from '@/components/animated-list'
import { EmptyState } from '@/components/empty-state'
import { SearchInput } from '@/components/search-input'
import { Pill } from '@/components/pill'
import { LOW_STOCK_THRESHOLD, products } from '@/lib/data'
import type { Product } from '@/lib/data'
import { formatCompactRupiah, formatNumber, formatRupiah } from '@/lib/format'
import { cn } from '@/lib/utils'

type CategoryFilter = 'Semua' | Product['category']

const CATEGORIES: CategoryFilter[] = ['Semua', 'Minuman', 'Makanan Ringan']
const STOCK_CAPACITY = 480

export function ProductsView() {
  const [category, setCategory] = useState<CategoryFilter>('Semua')
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState<Record<string, number>>({})
  const [orderSeq, setOrderSeq] = useState(1042)
  const [createdOrder, setCreatedOrder] = useState<{ id: string; units: number; total: number } | null>(null)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'Semua' || product.category === category
      if (!matchesCategory) return false
      if (!needle) return true
      return [product.name, product.sku].some((field) => field.toLowerCase().includes(needle))
    })
  }, [category, query])

  const totalUnits = products.reduce((sum, product) => sum + product.stock, 0)
  const lowStockCount = products.filter((product) => product.stock < LOW_STOCK_THRESHOLD).length
  const stockValue = products.reduce((sum, product) => sum + product.stock * product.price, 0)

  const draftLines = Object.entries(draft).filter(([, qty]) => qty > 0)
  const draftUnits = draftLines.reduce((sum, [, qty]) => sum + qty, 0)
  const draftTotal = draftLines.reduce((sum, [id, qty]) => {
    const product = products.find((item) => item.id === id)
    return sum + (product ? product.price * qty : 0)
  }, 0)

  const adjustDraft = (productId: string, delta: number) => {
    setDraft((previous) => {
      const next = Math.min(Math.max((previous[productId] ?? 0) + delta, 0), 99)
      return { ...previous, [productId]: next }
    })
  }

  const submitDraft = () => {
    if (draftUnits === 0) return
    setCreatedOrder({ id: `DRF-${orderSeq}`, units: draftUnits, total: draftTotal })
    setOrderSeq((seq) => seq + 1)
    setDraft({})
  }

  const summary = [
    { label: 'SKU aktif', value: String(products.length) },
    { label: 'Stok menipis', value: String(lowStockCount) },
    { label: 'Total stok', value: `${formatNumber(totalUnits)} unit` },
    { label: 'Nilai stok', value: formatCompactRupiah(stockValue) },
  ]

  return (
    <>
      <section
        aria-label="Ringkasan produk"
        className="glass glass-edge rise grid grid-cols-2 gap-2.5 rounded-[28px] p-3 sm:gap-3 sm:rounded-[30px] sm:p-5 xl:grid-cols-4"
      >
        {summary.map((item) => (
          <div key={item.label} className="card-inset rounded-[20px] p-3.5 sm:rounded-[22px] sm:p-4">
            <p className="text-[12px] font-medium text-muted-foreground sm:text-[13px]">{item.label}</p>
            <p
              className={cn(
                'mt-1.5 text-[21px] leading-none font-semibold tracking-[-0.04em] tabular-nums sm:mt-2 sm:text-[26px]',
                item.label === 'Stok menipis' && lowStockCount > 0 && 'text-warning-ink',
              )}
            >
              {item.value}
            </p>
          </div>
        ))}
      </section>

      <div
        className="glass-soft rise mt-3 flex flex-col gap-3 rounded-[24px] p-2.5 sm:mt-4 sm:rounded-[26px] md:flex-row md:items-center md:justify-between"
        style={{ animationDelay: '80ms' }}
      >
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-0.5" role="group" aria-label="Filter kategori produk">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn('chip', category === item ? 'chip-active' : 'chip-idle')}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="relative md:w-64 lg:w-72">
          <label htmlFor="product-search" className="sr-only">
            Cari nama produk atau SKU
          </label>
          <SearchInput id="product-search" value={query} onValueChange={setQuery} placeholder="Cari produk atau SKU" />
        </div>
      </div>

      {createdOrder && (
        <div
          role="status"
          className="rise mt-4 flex items-center gap-3 rounded-[24px] bg-success/12 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_0_0_1px_rgba(22,163,74,0.18)]"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-success text-primary-foreground">
            <Check className="size-4.5" strokeWidth={2.4} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-success-ink">Order draf {createdOrder.id} dibuat</p>
            <p className="mt-0.5 text-[13px] text-foreground/70">
              {createdOrder.units} unit · {formatRupiah(createdOrder.total)} · diteruskan ke antrean orders
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCreatedOrder(null)}
            aria-label="Tutup notifikasi order draf"
            className="grid size-8 shrink-0 place-items-center rounded-full text-success-ink transition hover:bg-success/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState icon={Search} title="Produk tidak ditemukan" description="Coba nama lain atau pilih kategori semua." />
      ) : (
        <AnimatedList animationKey={`${category}|${query}`} className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:gap-4 sm:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4">
          {filtered.map((product, index) => {
            const qty = draft[product.id] ?? 0
            const isLow = product.stock < LOW_STOCK_THRESHOLD
            const stockPercent = Math.min(100, Math.round((product.stock / STOCK_CAPACITY) * 100))

            return (
              <li
                key={product.id}
                className="glass rise flex flex-col rounded-[28px] p-3.5 sm:rounded-[30px] sm:p-4"
                style={{ animationDelay: `${60 + Math.min(index, 8) * 45}ms` }}
              >
                <div className="card-inset relative aspect-[4/3] overflow-hidden rounded-[20px] sm:rounded-[22px]">
                  <Image
                    src={product.image}
                    alt={`${product.name} kemasan ${product.sku}`}
                    fill
                    sizes="(min-width: 1792px) 22vw, (min-width: 1280px) 30vw, (min-width: 640px) 46vw, 92vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3">
                    <Pill tone={isLow ? 'orange' : 'neutral'} className="bg-white/85 backdrop-blur-sm">
                      {isLow ? 'Stok menipis' : product.category}
                    </Pill>
                  </span>
                </div>

                <div className="mt-4 flex flex-1 flex-col px-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[17px] leading-snug font-semibold tracking-[-0.02em] text-balance">
                        {product.name}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                        {product.sku} · {product.category}
                      </p>
                    </div>
                    <p className="shrink-0 text-[15px] font-semibold tabular-nums">{formatRupiah(product.price)}</p>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className={cn('font-medium', isLow ? 'text-warning-ink' : 'text-foreground/75')}>
                        Stok {formatNumber(product.stock)} unit
                      </span>
                      <span className="text-muted-foreground tabular-nums">{product.soldThisMonth} terjual</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink/[0.07]">
                      <div
                        className={cn('h-full rounded-full', isLow ? 'bg-warning' : 'bg-success')}
                        style={{ width: `${stockPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => adjustDraft(product.id, 1)}
                        className="btn btn-glass h-10 w-full"
                      >
                        <Plus className="size-4" aria-hidden="true" />
                        Tambah ke order
                        <span className="sr-only">{product.name}</span>
                      </button>
                    ) : (
                      <div className="flex h-10 items-center justify-between rounded-full bg-white/70 px-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_0_0_1px_rgba(11,14,20,0.06)]">
                        <button
                          type="button"
                          onClick={() => adjustDraft(product.id, -1)}
                          aria-label={`Kurangi ${product.name}`}
                          className="grid size-7 place-items-center rounded-full bg-white text-foreground shadow-sm transition hover:bg-ink/[0.05] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                        >
                          <Minus className="size-4" aria-hidden="true" />
                        </button>
                        <span className="text-sm font-semibold tabular-nums" aria-live="polite">
                          {qty} <span className="text-xs font-normal text-muted-foreground">unit</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustDraft(product.id, 1)}
                          aria-label={`Tambah ${product.name}`}
                          className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                        >
                          <Plus className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </AnimatedList>
      )}

      <div className="h-20" aria-hidden="true" />

      {draftUnits > 0 && (
        <div className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 sm:bottom-4 sm:px-4">
          <div
            role="region"
            aria-label="Order draf"
            className="glass glass-edge flex w-full max-w-xl items-center gap-2 rounded-[26px] py-2 pr-1.5 pl-3.5 shadow-[0_24px_48px_-20px_rgba(23,35,68,0.5)] sm:gap-3 sm:rounded-full sm:pr-2 sm:pl-5"
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold tabular-nums">{formatRupiah(draftTotal)}</p>
              <p className="text-[11px] text-muted-foreground">{draftUnits} unit dalam order draf</p>
            </div>
            <button
              type="button"
              onClick={() => setDraft({})}
              className="rounded-full px-2.5 py-1.5 text-[13px] font-medium text-muted-foreground transition hover:bg-ink/[0.05] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-3"
            >
              Kosongkan
            </button>
            <button type="button" onClick={submitDraft} className="btn btn-primary h-10 px-5">
              Buat order
            </button>
          </div>
        </div>
      )}
    </>
  )
}
