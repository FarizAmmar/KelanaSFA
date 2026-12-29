import {
  BadgePercent, ClipboardList, FileBarChart, MapPin, Package, ReceiptText, Route,
  ShoppingBag, Store, Target, TrendingUp, Truck, Undo2, Plug, type LucideIcon,
} from 'lucide-react'

export type SfaMenu = {
  slug: string
  label: string
  icon: LucideIcon
  color: string
  description: string
  items: { title: string; detail: string; status: string; tone: 'blue' | 'green' | 'orange' }[]
}

// Data contoh, ganti dengan data dari backend.
export const SFA_MENUS: SfaMenu[] = [
  {
    slug: 'rute', label: 'Rute Kunjungan', icon: Route, color: 'from-sky-400 to-blue-600',
    description: 'Urutan outlet yang dikunjungi hari ini.',
    items: [
      { title: 'Toko Sumber Rejeki', detail: 'Tebet, pukul 09.00', status: 'Selesai', tone: 'green' },
      { title: 'Warung Bu Sari', detail: 'Pancoran, pukul 10.30', status: 'Berikutnya', tone: 'blue' },
      { title: 'Minimarket Berkah', detail: 'Manggarai, pukul 13.00', status: 'Menunggu', tone: 'orange' },
    ],
  },
  {
    slug: 'penagihan', label: 'Penagihan', icon: ReceiptText, color: 'from-emerald-400 to-teal-600',
    description: 'Piutang outlet yang perlu ditagih.',
    items: [
      { title: 'Toko Sumber Rejeki', detail: 'Rp 2.450.000, tempo hari ini', status: 'Jatuh tempo', tone: 'orange' },
      { title: 'Warung Bu Sari', detail: 'Rp 875.000, tempo 3 hari lagi', status: 'Terjadwal', tone: 'blue' },
      { title: 'Minimarket Berkah', detail: 'Rp 1.320.000', status: 'Lunas', tone: 'green' },
    ],
  },
  {
    slug: 'retur', label: 'Retur Barang', icon: Undo2, color: 'from-rose-400 to-red-600',
    description: 'Pengajuan retur dari outlet.',
    items: [
      { title: 'Teh Botol Melati, 12 pcs', detail: 'Kemasan rusak, Warung Bu Sari', status: 'Ditinjau', tone: 'orange' },
      { title: 'Keripik Singkong, 5 pcs', detail: 'Kedaluwarsa, Toko Sumber Rejeki', status: 'Disetujui', tone: 'green' },
    ],
  },
  {
    slug: 'stok', label: 'Stok Kanvas', icon: Truck, color: 'from-amber-400 to-orange-600',
    description: 'Sisa barang di kendaraan sales.',
    items: [
      { title: 'Kopi Susu Gula Aren', detail: '48 pcs tersisa', status: 'Aman', tone: 'green' },
      { title: 'Teh Botol Melati', detail: '6 pcs tersisa', status: 'Menipis', tone: 'orange' },
    ],
  },
  {
    slug: 'target', label: 'Target & Insentif', icon: Target, color: 'from-violet-400 to-purple-600',
    description: 'Progres target dan perkiraan insentif bulan ini.',
    items: [
      { title: 'Target omzet', detail: 'Rp 132 jt dari Rp 160 jt', status: '83%', tone: 'blue' },
      { title: 'Kunjungan efektif', detail: '168 dari 180 kunjungan', status: '93%', tone: 'green' },
    ],
  },
  {
    slug: 'promo', label: 'Promo', icon: BadgePercent, color: 'from-pink-400 to-fuchsia-600',
    description: 'Program promo yang bisa ditawarkan.',
    items: [
      { title: 'Beli 10 Kopi Susu gratis 1', detail: 'Sampai 31 Desember', status: 'Aktif', tone: 'green' },
      { title: 'Diskon 5% order di atas Rp 1 jt', detail: 'Mulai 1 Januari', status: 'Segera', tone: 'blue' },
    ],
  },
  {
    slug: 'survei', label: 'Survei Outlet', icon: ClipboardList, color: 'from-cyan-400 to-sky-600',
    description: 'Cek display, harga, dan kompetitor.',
    items: [
      { title: 'Audit display rak', detail: 'Warung Bu Sari', status: 'Belum diisi', tone: 'orange' },
      { title: 'Harga kompetitor', detail: 'Minimarket Berkah', status: 'Terkirim', tone: 'green' },
    ],
  },
  {
    slug: 'laporan', label: 'Laporan', icon: FileBarChart, color: 'from-indigo-400 to-indigo-700',
    description: 'Ringkasan aktivitas tim lapangan.',
    items: [
      { title: 'Laporan harian', detail: 'Kunjungan dan order hari ini', status: 'Siap', tone: 'green' },
      { title: 'Rekap mingguan', detail: 'Performa per sales', status: 'Diproses', tone: 'blue' },
    ],
  },
]

export const CORE_MENUS = [
  { href: '/checkin', label: 'Check-in', icon: MapPin, color: 'from-blue-400 to-blue-700' },
  { href: '/orders', label: 'Order', icon: ShoppingBag, color: 'from-orange-400 to-rose-500' },
  { href: '/customers', label: 'Outlet', icon: Store, color: 'from-teal-400 to-cyan-700' },
  { href: '/products', label: 'Produk', icon: Package, color: 'from-yellow-400 to-amber-600' },
  { href: '/sales', label: 'Tim Sales', icon: TrendingUp, color: 'from-green-400 to-emerald-700' },
  { href: '/integrations', label: 'Integrasi', icon: Plug, color: 'from-slate-400 to-slate-700' },
]
