import type { Metadata } from 'next'

import { CustomersView } from '@/components/customers-view'
import { PageHeader } from '@/components/page-header'
import { Pill } from '@/components/pill'

export const metadata: Metadata = {
  title: 'Customers',
  description: 'Database outlet dan pelanggan beserta status kunjungan, piutang, dan riwayat order.',
}

export default function CustomersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Operasional · Database outlet"
        title="Customers"
        description="Semua outlet yang dikelola tim, lengkap dengan status kunjungan, piutang, dan kedekatan dari posisi sales."
      >
        <Pill tone="blue" className="h-9 px-3.5">
          3 area · Jakarta Selatan
        </Pill>
      </PageHeader>
      <CustomersView />
    </>
  )
}
