import { MenuGrid } from '@/components/dashboard/menu-grid'
import { IntegrationsCard } from '@/components/dashboard/integrations-card'
import { RecentOrdersCard, TopVisitsCard } from '@/components/dashboard/order-feed-cards'
import { ScheduleCard } from '@/components/dashboard/schedule-card'
import { OrdersTodayCard, TargetCard } from '@/components/dashboard/stat-cards'
import { TeamLiveCard } from '@/components/dashboard/team-live-card'
import { WeekStripCard } from '@/components/dashboard/week-strip-card'
import { PageHeader } from '@/components/page-header'
import { Dot, Pill } from '@/components/pill'

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sabtu, 26 Desember 2026"
        title="Selamat pagi, Raka"
        description="6 outlet menunggu kunjungan hari ini. Tim lapangan sudah bergerak sejak pukul 07.40."
      >
        <Pill tone="green" className="h-9 px-3.5">
          <Dot tone="green" pulse />
          6 sales aktif di lapangan
        </Pill>
      </PageHeader>

      <MenuGrid />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 xl:auto-rows-fr 2xl:gap-5">
        <div className="md:col-span-2 xl:col-span-4 xl:row-span-2">
          <ScheduleCard />
        </div>
        <div className="xl:col-span-4">
          <OrdersTodayCard />
        </div>
        <div className="xl:col-span-4">
          <TargetCard />
        </div>
        <div className="xl:col-span-4">
          <TeamLiveCard />
        </div>
        <div className="xl:col-span-4">
          <RecentOrdersCard />
        </div>
        <div className="xl:col-span-4">
          <WeekStripCard />
        </div>
        <div className="xl:col-span-4">
          <TopVisitsCard />
        </div>
        <div className="xl:col-span-4">
          <IntegrationsCard />
        </div>
      </div>
    </>
  )
}
