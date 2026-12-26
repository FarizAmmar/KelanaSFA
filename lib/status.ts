import type { CustomerStatus, OrderStatus } from '@/lib/data'
import type { Tone } from '@/components/pill'

export const orderStatusMeta: Record<OrderStatus, { label: string; tone: Tone }> = {
  baru: { label: 'Baru', tone: 'blue' },
  diproses: { label: 'Diproses', tone: 'orange' },
  dikirim: { label: 'Dikirim', tone: 'neutral' },
  selesai: { label: 'Selesai', tone: 'green' },
  batal: { label: 'Dibatalkan', tone: 'neutral' },
}

export const customerStatusMeta: Record<CustomerStatus, { label: string; tone: Tone }> = {
  aktif: { label: 'Aktif', tone: 'green' },
  'perlu-kunjungan': { label: 'Perlu kunjungan', tone: 'orange' },
  baru: { label: 'Prospek baru', tone: 'blue' },
}
