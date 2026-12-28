import { PageHeader } from '@/components/page-header'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { Avatar } from '@/components/avatar'

export default function SettingsPage() {
  return (
    <div className="rise">
      <PageHeader eyebrow="PREFERENSI" title="Pengaturan" description="Atur akun dan pengalaman Kelana sesuai cara kerjamu." />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.72fr)]">
        <section id="account" className="glass glass-edge rounded-[28px] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="icon-tile"><span className="text-lg">✦</span></span>
            <div>
              <h2 className="text-base font-semibold tracking-tight">Profil & akun</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">Informasi akun yang sedang digunakan.</p>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white/45 p-4 dark:bg-white/[0.045]">
            <Avatar src="/avatars/raka.webp" alt="Raka Prasetya" size="lg" />
            <div className="min-w-0">
              <p className="font-semibold">Raka Prasetya</p>
              <p className="mt-1 text-sm text-muted-foreground">Sales Manager · Jakarta</p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Informasi profil saat ini merupakan data tampilan aplikasi. Pengelolaan akun terhubung dapat ditambahkan saat backend autentikasi tersedia.</p>
        </section>

        <section className="glass glass-edge rounded-[28px] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="icon-tile"><span className="text-lg">◐</span></span>
            <div>
              <h2 className="text-base font-semibold tracking-tight">Tampilan</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">Pilih tema aplikasi.</p>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between rounded-2xl bg-white/45 p-3 dark:bg-white/[0.045]">
            <div>
              <p className="text-sm font-medium">Mode terang / gelap</p>
              <p className="mt-1 text-xs text-muted-foreground">Atau ikuti pengaturan perangkat.</p>
            </div>
            <ThemeToggle />
          </div>
        </section>
      </div>
      <section id="help" className="glass glass-edge mt-5 rounded-[28px] p-5 sm:p-6">
        <h2 className="text-base font-semibold tracking-tight">Bantuan</h2>
        <p className="mt-1.5 text-sm text-muted-foreground">Butuh bantuan menggunakan Kelana? Hubungi administrator workspace untuk mendapatkan dukungan.</p>
      </section>
    </div>
  )
}
