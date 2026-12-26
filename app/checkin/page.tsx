import type { Metadata } from 'next'

import { CheckinView } from '@/components/checkin-view'
import { PageHeader } from '@/components/page-header'
import { Dot, Pill } from '@/components/pill'

export const metadata: Metadata = {
  title: 'Check-in',
  description: 'Check-in dan check-out kunjungan sales di outlet dengan verifikasi lokasi dan riwayat kunjungan.',
}

export default function CheckinPage() {
  return (
    <>
      <PageHeader
        eyebrow="Operasional · Kunjungan lapangan"
        title="Check-in & Check-out"
        description="Verifikasi kehadiran di outlet, catat durasi kunjungan, lalu tutup dengan ringkasan yang langsung masuk riwayat tim."
      >
        <Pill tone="green" className="h-9 px-3.5">
          <Dot tone="green" pulse />
          GPS aktif · akurasi 8 m
        </Pill>
      </PageHeader>
      <CheckinView />
    </>
  )
}
