import type { Metadata } from 'next'

import { OrdersView } from '@/components/orders-view'
import { PageHeader } from '@/components/page-header'
import { Dot, Pill } from '@/components/pill'

export const metadata: Metadata = {
  title: 'Orders',
  description: 'Pantau dan kelola order sales lapangan serta marketplace dalam satu antrean.',
}

export default function OrdersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Operasional · Sabtu, 26 Desember"
        title="Orders"
        description="Pantau pesanan dari sales lapangan dan marketplace dalam satu antrean. Klik order untuk melihat rincian item."
      >
        <Pill tone="green" className="h-9 px-3.5">
          <Dot tone="green" pulse />
          Antrean diperbarui 30 detik lalu
        </Pill>
      </PageHeader>
      <OrdersView />
    </>
  )
}
