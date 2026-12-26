import type { Metadata } from 'next'

import { IntegrationsView } from '@/components/integrations-view'
import { PageHeader } from '@/components/page-header'
import { Dot, Pill } from '@/components/pill'

export const metadata: Metadata = {
  title: 'Integrations',
  description: 'Hubungkan Kelana dengan WhatsApp, marketplace, pembukuan, dan tools produktivitas tim.',
}

export default function IntegrationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tim & sistem · Konektivitas"
        title="Integrations"
        description="Satu tempat untuk menghubungkan aplikasi yang dipakai tim. Aktifkan atau putuskan koneksi kapan saja."
      >
        <Pill tone="green" className="h-9 px-3.5">
          <Dot tone="green" pulse />
          Sinkron 2 menit lalu
        </Pill>
      </PageHeader>
      <IntegrationsView />
    </>
  )
}
