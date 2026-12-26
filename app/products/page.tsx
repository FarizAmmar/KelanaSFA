import type { Metadata } from 'next'

import { PageHeader } from '@/components/page-header'
import { Pill } from '@/components/pill'
import { ProductsView } from '@/components/products-view'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Katalog produk, stok, dan pembuatan order draf untuk tim sales lapangan.',
}

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Operasional · Katalog"
        title="Products"
        description="Cek ketersediaan stok dan susun order draf untuk pelanggan. Stok di bawah 40 unit ditandai agar cepat diisi ulang."
      >
        <Pill tone="blue" className="h-9 px-3.5">
          Harga update 2 jam lalu
        </Pill>
      </PageHeader>
      <ProductsView />
    </>
  )
}
