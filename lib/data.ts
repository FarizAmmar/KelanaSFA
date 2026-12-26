export type Period = 'today' | 'week' | 'month'

export type Rep = {
  id: string
  name: string
  avatar: string
  area: string
  targetMonth: number
  revenue: Record<Period, number>
  orders: Record<Period, number>
  visits: Record<Period, number>
  trend: number[]
}

export const team: Rep[] = [
  {
    id: 'dimas',
    name: 'Dimas Anggara',
    avatar: '/avatars/dimas.webp',
    area: 'Tebet · Pancoran',
    targetMonth: 160_000_000,
    revenue: { today: 6_250_000, week: 34_600_000, month: 132_400_000 },
    orders: { today: 4, week: 16, month: 64 },
    visits: { today: 7, week: 41, month: 168 },
    trend: [58, 72, 64, 88, 76, 92, 100],
  },
  {
    id: 'salsa',
    name: 'Salsabila Putri',
    avatar: '/avatars/salsa.webp',
    area: 'Tebet · Manggarai',
    targetMonth: 145_000_000,
    revenue: { today: 7_400_000, week: 31_800_000, month: 124_600_000 },
    orders: { today: 5, week: 15, month: 58 },
    visits: { today: 6, week: 38, month: 154 },
    trend: [70, 66, 82, 74, 90, 96, 84],
  },
  {
    id: 'yoga',
    name: 'Yoga Pratama',
    avatar: '/avatars/yoga.webp',
    area: 'Cawang · Kalibata',
    targetMonth: 135_000_000,
    revenue: { today: 4_800_000, week: 24_900_000, month: 98_200_000 },
    orders: { today: 3, week: 12, month: 49 },
    visits: { today: 5, week: 34, month: 141 },
    trend: [64, 58, 72, 80, 68, 74, 88],
  },
  {
    id: 'nabila',
    name: 'Nabila Rahma',
    avatar: '/avatars/nabila.webp',
    area: 'Kuningan · Setiabudi',
    targetMonth: 130_000_000,
    revenue: { today: 5_600_000, week: 27_400_000, month: 101_900_000 },
    orders: { today: 4, week: 13, month: 52 },
    visits: { today: 6, week: 36, month: 149 },
    trend: [60, 74, 70, 82, 86, 78, 92],
  },
  {
    id: 'bagas',
    name: 'Bagas Wirawan',
    avatar: '/avatars/bagas.webp',
    area: 'Mampang · Blok M',
    targetMonth: 125_000_000,
    revenue: { today: 3_900_000, week: 19_800_000, month: 79_400_000 },
    orders: { today: 3, week: 10, month: 41 },
    visits: { today: 5, week: 31, month: 126 },
    trend: [52, 60, 57, 66, 72, 64, 70],
  },
  {
    id: 'citra',
    name: 'Citra Lestari',
    avatar: '/avatars/citra.webp',
    area: 'Pancoran · Duren Tiga',
    targetMonth: 140_000_000,
    revenue: { today: 6_100_000, week: 29_600_000, month: 112_800_000 },
    orders: { today: 4, week: 14, month: 55 },
    visits: { today: 6, week: 39, month: 158 },
    trend: [66, 70, 78, 72, 84, 88, 94],
  },
]

export function getRep(id: string) {
  return team.find((rep) => rep.id === id) ?? team[0]
}

export const repById = Object.fromEntries(team.map((rep) => [rep.id, rep])) as Record<string, Rep>

export type Product = {
  id: string
  name: string
  sku: string
  category: 'Minuman' | 'Makanan Ringan'
  price: number
  stock: number
  soldThisMonth: number
  image: string
}

export const products: Product[] = [
  {
    id: 'kopi-susu',
    name: 'Kopi Susu Gula Aren',
    sku: 'KSG-250',
    category: 'Minuman',
    price: 8_500,
    stock: 240,
    soldThisMonth: 248,
    image: '/products/kopi-susu.webp',
  },
  {
    id: 'teh-botol',
    name: 'Teh Botol Melati',
    sku: 'TBM-350',
    category: 'Minuman',
    price: 6_000,
    stock: 36,
    soldThisMonth: 96,
    image: '/products/teh-botol.webp',
  },
  {
    id: 'keripik',
    name: 'Keripik Singkong Balado',
    sku: 'KSB-150',
    category: 'Makanan Ringan',
    price: 12_000,
    stock: 180,
    soldThisMonth: 132,
    image: '/products/keripik.webp',
  },
  {
    id: 'air-mineral',
    name: 'Air Mineral 600 ml',
    sku: 'AMR-600',
    category: 'Minuman',
    price: 3_500,
    stock: 420,
    soldThisMonth: 310,
    image: '/products/air-mineral.webp',
  },
  {
    id: 'susu-cokelat',
    name: 'Susu Cokelat UHT',
    sku: 'SCU-200',
    category: 'Minuman',
    price: 7_000,
    stock: 28,
    soldThisMonth: 84,
    image: '/products/susu-cokelat.webp',
  },
  {
    id: 'biskuit',
    name: 'Biskuit Kelapa',
    sku: 'BKL-200',
    category: 'Makanan Ringan',
    price: 15_000,
    stock: 96,
    soldThisMonth: 67,
    image: '/products/biskuit.webp',
  },
]

export const productById = Object.fromEntries(products.map((product) => [product.id, product])) as Record<
  string,
  Product
>

export const LOW_STOCK_THRESHOLD = 40

export type CustomerType = 'Warung' | 'Toko' | 'Minimarket' | 'Kafe' | 'Grosir'
export type CustomerStatus = 'aktif' | 'perlu-kunjungan' | 'baru'

export type Customer = {
  id: string
  name: string
  type: CustomerType
  owner: string
  area: string
  address: string
  lastVisit: string
  outstanding: number
  orders: number
  status: CustomerStatus
  lat: number
  lng: number
  distance: string
}

export const customers: Customer[] = [
  {
    id: 'c1',
    name: 'Warung Bu Sari',
    type: 'Warung',
    owner: 'Sari Wulandari',
    area: 'Tebet, Jakarta Selatan',
    address: 'Jl. Tebet Barat Dalam Raya No. 12',
    lastVisit: 'Hari ini, 08.15',
    outstanding: 0,
    orders: 14,
    status: 'aktif',
    lat: -6.2264,
    lng: 106.854,
    distance: '120 m',
  },
  {
    id: 'c2',
    name: 'Toko Makmur Jaya',
    type: 'Toko',
    owner: 'Hendra Wijaya',
    area: 'Pancoran, Jakarta Selatan',
    address: 'Jl. Pancoran Raya No. 48',
    lastVisit: '2 hari lalu',
    outstanding: 1_850_000,
    orders: 27,
    status: 'perlu-kunjungan',
    lat: -6.2248,
    lng: 106.8495,
    distance: '450 m',
  },
  {
    id: 'c3',
    name: 'Kopi Senja Tebet',
    type: 'Kafe',
    owner: 'Alya Ramadhani',
    area: 'Tebet, Jakarta Selatan',
    address: 'Jl. Tebet Timur Dalam No. 7',
    lastVisit: 'Hari ini, 08.58',
    outstanding: 0,
    orders: 9,
    status: 'aktif',
    lat: -6.2295,
    lng: 106.8583,
    distance: '1,2 km',
  },
  {
    id: 'c4',
    name: 'Minimarket Sinar 24',
    type: 'Minimarket',
    owner: 'Budi Santoso',
    area: 'Kuningan, Jakarta Selatan',
    address: 'Jl. HR Rasuna Said No. 21',
    lastVisit: 'Kemarin, 09.12',
    outstanding: 0,
    orders: 31,
    status: 'aktif',
    lat: -6.2211,
    lng: 106.8332,
    distance: '2,4 km',
  },
  {
    id: 'c5',
    name: 'Grosir Sumber Rejeki',
    type: 'Grosir',
    owner: 'Lie Kurniawan',
    area: 'Cawang, Jakarta Timur',
    address: 'Jl. MT Haryono No. 88',
    lastVisit: '3 hari lalu',
    outstanding: 4_200_000,
    orders: 19,
    status: 'perlu-kunjungan',
    lat: -6.2421,
    lng: 106.8688,
    distance: '3,1 km',
  },
  {
    id: 'c6',
    name: 'Warung Pak Haji',
    type: 'Warung',
    owner: 'H. Abdul Rohman',
    area: 'Kalibata, Jakarta Selatan',
    address: 'Jl. Kalibata Raya No. 5',
    lastVisit: 'Hari ini, 07.55',
    outstanding: 0,
    orders: 22,
    status: 'aktif',
    lat: -6.2548,
    lng: 106.8576,
    distance: '3,4 km',
  },
  {
    id: 'c7',
    name: 'Kafe Ruang Tengah',
    type: 'Kafe',
    owner: 'Dewi Anggraini',
    area: 'Pancoran, Jakarta Selatan',
    address: 'Jl. Rawajati Timur No. 3',
    lastVisit: 'Hari ini, 07.40',
    outstanding: 450_000,
    orders: 7,
    status: 'aktif',
    lat: -6.233,
    lng: 106.8517,
    distance: '1,4 km',
  },
  {
    id: 'c8',
    name: 'Toko Anugerah',
    type: 'Toko',
    owner: 'Siti Aminah',
    area: 'Mampang, Jakarta Selatan',
    address: 'Jl. Mampang Prapatan No. 17',
    lastVisit: '6 hari lalu',
    outstanding: 2_300_000,
    orders: 12,
    status: 'perlu-kunjungan',
    lat: -6.237,
    lng: 106.8229,
    distance: '3,8 km',
  },
  {
    id: 'c9',
    name: 'Warung Tegal Barokah',
    type: 'Warung',
    owner: 'Slamet Riyadi',
    area: 'Tebet, Jakarta Selatan',
    address: 'Jl. Tebet Raya No. 104',
    lastVisit: 'Belum pernah',
    outstanding: 0,
    orders: 0,
    status: 'baru',
    lat: -6.2281,
    lng: 106.8559,
    distance: '300 m',
  },
]

export type OrderStatus = 'baru' | 'diproses' | 'dikirim' | 'selesai' | 'batal'

export type OrderItem = {
  productId: string
  name: string
  qty: number
  price: number
}

export type Order = {
  id: string
  customer: string
  area: string
  repId: string
  time: string
  status: OrderStatus
  payment: 'Tunai' | 'Transfer' | 'Kredit 14 hari'
  items: OrderItem[]
}

export const orders: Order[] = [
  {
    id: 'ORD-2481',
    customer: 'Warung Bu Sari',
    area: 'Tebet',
    repId: 'salsa',
    time: '09.42',
    status: 'baru',
    payment: 'Tunai',
    items: [
      { productId: 'kopi-susu', name: 'Kopi Susu Gula Aren', qty: 24, price: 8_500 },
      { productId: 'teh-botol', name: 'Teh Botol Melati', qty: 12, price: 6_000 },
      { productId: 'keripik', name: 'Keripik Singkong Balado', qty: 10, price: 12_000 },
    ],
  },
  {
    id: 'ORD-2480',
    customer: 'Toko Makmur Jaya',
    area: 'Pancoran',
    repId: 'dimas',
    time: '09.15',
    status: 'diproses',
    payment: 'Kredit 14 hari',
    items: [
      { productId: 'air-mineral', name: 'Air Mineral 600 ml', qty: 48, price: 3_500 },
      { productId: 'kopi-susu', name: 'Kopi Susu Gula Aren', qty: 36, price: 8_500 },
      { productId: 'biskuit', name: 'Biskuit Kelapa', qty: 12, price: 15_000 },
    ],
  },
  {
    id: 'ORD-2479',
    customer: 'Kopi Senja Tebet',
    area: 'Tebet',
    repId: 'nabila',
    time: '08.58',
    status: 'dikirim',
    payment: 'Transfer',
    items: [
      { productId: 'susu-cokelat', name: 'Susu Cokelat UHT', qty: 24, price: 7_000 },
      { productId: 'kopi-susu', name: 'Kopi Susu Gula Aren', qty: 24, price: 8_500 },
      { productId: 'biskuit', name: 'Biskuit Kelapa', qty: 6, price: 15_000 },
    ],
  },
  {
    id: 'ORD-2478',
    customer: 'Minimarket Sinar 24',
    area: 'Kuningan',
    repId: 'citra',
    time: '08.31',
    status: 'selesai',
    payment: 'Tunai',
    items: [
      { productId: 'teh-botol', name: 'Teh Botol Melati', qty: 48, price: 6_000 },
      { productId: 'air-mineral', name: 'Air Mineral 600 ml', qty: 48, price: 3_500 },
      { productId: 'keripik', name: 'Keripik Singkong Balado', qty: 24, price: 12_000 },
    ],
  },
  {
    id: 'ORD-2477',
    customer: 'Grosir Sumber Rejeki',
    area: 'Cawang',
    repId: 'yoga',
    time: '08.12',
    status: 'diproses',
    payment: 'Kredit 14 hari',
    items: [
      { productId: 'kopi-susu', name: 'Kopi Susu Gula Aren', qty: 96, price: 8_500 },
      { productId: 'teh-botol', name: 'Teh Botol Melati', qty: 72, price: 6_000 },
      { productId: 'susu-cokelat', name: 'Susu Cokelat UHT', qty: 48, price: 7_000 },
    ],
  },
  {
    id: 'ORD-2476',
    customer: 'Warung Pak Haji',
    area: 'Kalibata',
    repId: 'bagas',
    time: '07.55',
    status: 'baru',
    payment: 'Tunai',
    items: [
      { productId: 'keripik', name: 'Keripik Singkong Balado', qty: 18, price: 12_000 },
      { productId: 'air-mineral', name: 'Air Mineral 600 ml', qty: 24, price: 3_500 },
    ],
  },
  {
    id: 'ORD-2475',
    customer: 'Kafe Ruang Tengah',
    area: 'Pancoran',
    repId: 'salsa',
    time: '07.40',
    status: 'baru',
    payment: 'Transfer',
    items: [
      { productId: 'susu-cokelat', name: 'Susu Cokelat UHT', qty: 36, price: 7_000 },
      { productId: 'biskuit', name: 'Biskuit Kelapa', qty: 10, price: 15_000 },
    ],
  },
  {
    id: 'ORD-2474',
    customer: 'Toko Anugerah',
    area: 'Mampang',
    repId: 'dimas',
    time: '07.18',
    status: 'batal',
    payment: 'Tunai',
    items: [
      { productId: 'teh-botol', name: 'Teh Botol Melati', qty: 24, price: 6_000 },
      { productId: 'biskuit', name: 'Biskuit Kelapa', qty: 6, price: 15_000 },
    ],
  },
  {
    id: 'ORD-2473',
    customer: 'Warung Bu Sari',
    area: 'Tebet',
    repId: 'nabila',
    time: 'Kemarin, 16.40',
    status: 'dikirim',
    payment: 'Kredit 14 hari',
    items: [
      { productId: 'air-mineral', name: 'Air Mineral 600 ml', qty: 36, price: 3_500 },
      { productId: 'kopi-susu', name: 'Kopi Susu Gula Aren', qty: 12, price: 8_500 },
      { productId: 'teh-botol', name: 'Teh Botol Melati', qty: 12, price: 6_000 },
    ],
  },
]

export function orderTotal(order: Order) {
  return order.items.reduce((sum, item) => sum + item.qty * item.price, 0)
}

export function orderUnits(order: Order) {
  return order.items.reduce((sum, item) => sum + item.qty, 0)
}

export type IntegrationCategory = 'Komunikasi' | 'Marketplace' | 'Keuangan' | 'Produktivitas'

export type Integration = {
  id: string
  name: string
  logo: string
  category: IntegrationCategory
  description: string
  connected: boolean
  connectedDetail: string
}

export const integrations: Integration[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    logo: '/logos/whatsapp.svg',
    category: 'Komunikasi',
    description: 'Kirim konfirmasi order dan pengingat tagihan otomatis ke pelanggan.',
    connected: true,
    connectedDetail: '3 nomor bisnis · 128 pesan terkirim minggu ini',
  },
  {
    id: 'slack',
    name: 'Slack',
    logo: '/logos/slack.svg',
    category: 'Komunikasi',
    description: 'Terima notifikasi order baru dan approval stok di channel tim.',
    connected: false,
    connectedDetail: '',
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    logo: '/logos/mailchimp.svg',
    category: 'Komunikasi',
    description: 'Sinkronkan daftar pelanggan untuk kampanye promo mingguan.',
    connected: false,
    connectedDetail: '',
  },
  {
    id: 'shopify',
    name: 'Shopify',
    logo: '/logos/shopify.svg',
    category: 'Marketplace',
    description: 'Tarik order toko online dan stok ke dalam satu antrean kerja.',
    connected: true,
    connectedDetail: 'Toko Kelana Official · sinkron tiap 5 menit',
  },
  {
    id: 'tokopedia',
    name: 'Tokopedia',
    logo: '/logos/tokopedia.svg',
    category: 'Marketplace',
    description: 'Gabungkan pesanan marketplace dengan rute pengiriman sales.',
    connected: false,
    connectedDetail: '',
  },
  {
    id: 'shopee',
    name: 'Shopee',
    logo: '/logos/shopee.svg',
    category: 'Marketplace',
    description: 'Pantau pesanan dan stok marketplace tanpa buka dua aplikasi.',
    connected: false,
    connectedDetail: '',
  },
  {
    id: 'accurate',
    name: 'Accurate',
    logo: '/logos/accurate.svg',
    category: 'Keuangan',
    description: 'Sinkronkan invoice, piutang, dan jurnal penjualan otomatis.',
    connected: true,
    connectedDetail: 'PT Kelana Nusantara · 214 invoice tersinkron',
  },
  {
    id: 'midtrans',
    name: 'Midtrans',
    logo: '/logos/midtrans.svg',
    category: 'Keuangan',
    description: 'Terima pembayaran digital langsung dari link order sales.',
    connected: false,
    connectedDetail: '',
  },
  {
    id: 'google-sheets',
    name: 'Google Sheets',
    logo: '/logos/google-sheets.svg',
    category: 'Produktivitas',
    description: 'Ekspor laporan kunjungan dan order ke spreadsheet tim.',
    connected: true,
    connectedDetail: 'Laporan Harian 2026 · 6 sheet aktif',
  },
  {
    id: 'notion',
    name: 'Notion',
    logo: '/logos/notion.svg',
    category: 'Produktivitas',
    description: 'Tulis ringkasan kunjungan ke database dokumen tim.',
    connected: false,
    connectedDetail: '',
  },
]

export type WeekDay = {
  id: string
  label: string
  dayName: string
  date: number
  visits: number
  orders: number
  revenue: number
  state: 'past' | 'today' | 'upcoming'
}

export const weekDays: WeekDay[] = [
  { id: 'sen', label: 'Sen', dayName: 'Senin', date: 21, visits: 6, orders: 4, revenue: 5_800_000, state: 'past' },
  { id: 'sel', label: 'Sel', dayName: 'Selasa', date: 22, visits: 5, orders: 3, revenue: 4_200_000, state: 'past' },
  { id: 'rab', label: 'Rab', dayName: 'Rabu', date: 23, visits: 7, orders: 5, revenue: 6_950_000, state: 'past' },
  { id: 'kam', label: 'Kam', dayName: 'Kamis', date: 24, visits: 4, orders: 2, revenue: 3_100_000, state: 'past' },
  { id: 'jum', label: 'Jum', dayName: 'Jumat', date: 25, visits: 5, orders: 3, revenue: 4_850_000, state: 'past' },
  { id: 'sab', label: 'Sab', dayName: 'Sabtu', date: 26, visits: 4, orders: 3, revenue: 6_250_000, state: 'today' },
  { id: 'min', label: 'Min', dayName: 'Minggu', date: 27, visits: 0, orders: 0, revenue: 0, state: 'upcoming' },
]

export const todayId = 'sab'

// Tujuh hari terakhir, berakhir di hari ini (Sabtu).
export const ordersTrend = [
  { label: 'Min', value: 11 },
  { label: 'Sen', value: 14 },
  { label: 'Sel', value: 18 },
  { label: 'Rab', value: 16 },
  { label: 'Kam', value: 21 },
  { label: 'Jum', value: 19 },
  { label: 'Sab', value: 24 },
]

// Omzet tim per hari dalam juta rupiah, berakhir di hari ini (Sabtu).
export const teamDailyRevenue = [
  { label: 'Min', value: 18.5 },
  { label: 'Sen', value: 22.2 },
  { label: 'Sel', value: 26.8 },
  { label: 'Rab', value: 21.4 },
  { label: 'Kam', value: 25.8 },
  { label: 'Jum', value: 19.4 },
  { label: 'Sab', value: 34.0 },
]

export const areaShare = [
  { area: 'Tebet', share: 34, value: 220_800_000 },
  { area: 'Pancoran', share: 26, value: 168_800_000 },
  { area: 'Kuningan', share: 21, value: 136_400_000 },
  { area: 'Cawang', share: 19, value: 123_300_000 },
]

export const routeStops = [
  { id: 'c1', name: 'Warung Bu Sari', time: '08.15', state: 'done' as const },
  { id: 'c2', name: 'Toko Makmur Jaya', time: '09.45', state: 'now' as const },
  { id: 'c3', name: 'Kopi Senja Tebet', time: '11.10', state: 'next' as const },
  { id: 'c7', name: 'Kafe Ruang Tengah', time: '13.30', state: 'next' as const },
]

export type VisitRecord = {
  id: string
  outlet: string
  dateLabel: string
  durationLabel: string
  orderLabel: string | null
}

export const visitHistory: VisitRecord[] = [
  {
    id: 'v-1',
    outlet: 'Toko Makmur Jaya',
    dateLabel: 'Kemarin, 14.05 – 14.42',
    durationLabel: '37 mnt',
    orderLabel: 'ORD-2468 · Rp 540 rb',
  },
  {
    id: 'v-2',
    outlet: 'Grosir Sumber Rejeki',
    dateLabel: 'Kemarin, 11.20 – 11.58',
    durationLabel: '38 mnt',
    orderLabel: 'ORD-2464 · Rp 1,2 jt',
  },
  {
    id: 'v-3',
    outlet: 'Minimarket Sinar 24',
    dateLabel: 'Kemarin, 09.12 – 09.51',
    durationLabel: '39 mnt',
    orderLabel: 'ORD-2461 · Rp 744 rb',
  },
  {
    id: 'v-4',
    outlet: 'Warung Pak Haji',
    dateLabel: 'Kemarin, 08.10 – 08.26',
    durationLabel: '16 mnt',
    orderLabel: null,
  },
]
