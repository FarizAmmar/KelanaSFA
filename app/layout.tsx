import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'
import { AmbientBackdrop } from '@/components/ambient-backdrop'
import { AppShell } from '@/components/app-shell'
import { ThemeProvider } from '@/components/theme/theme-provider'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

export const metadata: Metadata = {
  title: {
    default: 'Kelana — Field Sales OS',
    template: '%s · Kelana',
  },
  description:
    'Dashboard SFA untuk tim lapangan: rencana kunjungan, order, produk, pelanggan, performa sales, dan integrasi dalam satu layar.',
  applicationName: 'Kelana',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#eef0f5',
  colorScheme: 'light dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const saved = localStorage.getItem('kelana-theme'); const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches; const theme = saved === 'light' || saved === 'dark' ? saved : systemDark ? 'dark' : 'light'; document.documentElement.dataset.theme = theme; } catch { document.documentElement.dataset.theme = 'light'; } })();`,
          }}
        />
      </head>
      <body className="min-h-dvh font-sans">
        <ThemeProvider>
          <AmbientBackdrop />
          <AppShell>{children}</AppShell>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
