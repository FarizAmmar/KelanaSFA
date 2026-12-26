import type { Metadata } from 'next'

import { SalesView } from '@/components/sales-view'

export const metadata: Metadata = {
  title: 'Sales',
  description: 'Performa tim sales lapangan: omzet, kunjungan, target, dan kontribusi area.',
}

export default function SalesPage() {
  return <SalesView />
}
