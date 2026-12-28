'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, MapPin, ShieldCheck, Users, Zap } from 'lucide-react'

import { Brand } from '@/components/brand'
import { ThemeToggle } from '@/components/theme/theme-toggle'

type AuthMode = 'login' | 'signup'

const benefits = [
  { icon: MapPin, title: 'Aktivitas lapangan terpantau', detail: 'Kunjungan, check-in, dan wilayah kerja dalam satu alur.' },
  { icon: Users, title: 'Tim bergerak lebih terarah', detail: 'Pantau progres tim dan tindak lanjut pelanggan.' },
  { icon: Zap, title: 'Operasional lebih ringkas', detail: 'Order, produk, dan performa sales saling terhubung.' },
]

export function AuthPage({ mode }: { mode: AuthMode }) {
  const isSignup = mode === 'signup'
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    if (isSignup && formData.get('password') !== formData.get('confirmPassword')) {
      setMessage('Konfirmasi kata sandi belum sama. Periksa kembali kedua kolom kata sandi.')
      return
    }
    setMessage('Tampilan autentikasi sudah siap. Proses masuk dan pembuatan akun belum dihubungkan ke backend.')
  }

  return (
    <main className="relative min-h-dvh overflow-hidden px-4 py-5 sm:px-6 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute -top-44 -left-40 size-[520px] rounded-full bg-primary/10 blur-[100px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 size-[520px] rounded-full bg-emerald-400/10 blur-[110px]" />

      <header className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between">
        <Brand />
        <ThemeToggle />
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] items-center gap-10 py-10 lg:min-h-[calc(100dvh-100px)] lg:grid-cols-[1fr_0.88fr] lg:gap-20 lg:py-8">
        <section className="hidden lg:block">
          <div className="max-w-[590px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-primary-ink">
              <span className="size-1.5 rounded-full bg-success" />
              FIELD SALES, CONNECTED
            </span>
            <h1 className="mt-7 text-5xl leading-[1.08] font-semibold tracking-[-0.055em] xl:text-6xl">
              Semua aktivitas tim lapangan, <span className="text-primary">dalam satu kendali.</span>
            </h1>
            <p className="mt-6 max-w-[490px] text-base leading-8 text-muted-foreground">
              Kelana membantu bisnis mengelola pelanggan, kunjungan, pesanan, dan performa sales dengan alur kerja yang lebih jelas.
            </p>

            <div className="mt-12 space-y-7">
              {benefits.map(({ icon: Icon, title, detail }) => (
                <div className="flex items-start gap-4" key={title}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[480px]">
          <div className="rounded-[30px] bg-card/75 p-6 shadow-[0_24px_80px_-36px_rgba(20,35,65,0.28)] backdrop-blur-xl sm:p-9">
            <div className="mb-8 lg:hidden">
              <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Field Sales OS</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-primary">{isSignup ? 'MULAI BERSAMA KELANA' : 'SELAMAT DATANG KEMBALI'}</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em]">{isSignup ? 'Buat akun baru' : 'Masuk ke akun Anda'}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {isSignup ? 'Siapkan ruang kerja untuk mengelola aktivitas tim sales Anda.' : 'Lanjutkan mengelola aktivitas dan performa tim lapangan.'}
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              {isSignup && (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-medium" htmlFor="full-name">Nama lengkap</label>
                    <input id="full-name" name="name" autoComplete="name" required placeholder="Nama Anda" className="field h-12 px-4" />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium" htmlFor="company">Nama bisnis</label>
                    <input id="company" name="company" autoComplete="organization" required placeholder="Nama perusahaan atau bisnis" className="field h-12 px-4" />
                  </div>
                </>
              )}
              <div>
                <label className="mb-2 block text-sm font-medium" htmlFor="email">Email kerja</label>
                <span className="relative block">
                  <Mail className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                  <input id="email" name="email" type="email" autoComplete="email" required placeholder="nama@perusahaan.com" className="field h-12 pr-4 pl-11" />
                </span>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className="text-sm font-medium" htmlFor="password">Kata sandi</label>
                  {!isSignup && <span className="text-xs text-muted-foreground">Minimal 8 karakter</span>}
                </div>
                <span className="relative block">
                  <LockKeyhole className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                  <input id="password" name="password" type={showPassword ? 'text' : 'password'} autoComplete={isSignup ? 'new-password' : 'current-password'} minLength={8} required placeholder="Masukkan kata sandi" className="field h-12 pr-12 pl-11" />
                  <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'} className="absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground transition hover:text-foreground">
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </span>
              </div>
              {isSignup && (
                <div>
                  <label className="mb-2 block text-sm font-medium" htmlFor="confirm-password">Konfirmasi kata sandi</label>
                  <input id="confirm-password" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required placeholder="Ulangi kata sandi" className="field h-12 px-4" />
                </div>
              )}
              {!isSignup && (
                <label className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <input type="checkbox" name="remember" className="size-4 accent-primary" />
                  Ingat saya di perangkat ini
                </label>
              )}
              {isSignup && (
                <label className="flex items-start gap-2.5 text-xs leading-5 text-muted-foreground">
                  <input type="checkbox" name="terms" required className="mt-0.5 size-4 shrink-0 accent-primary" />
                  Saya menyetujui ketentuan penggunaan dan kebijakan privasi Kelana.
                </label>
              )}

              <button type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_12px_24px_-12px_rgba(10,111,224,0.8)] transition hover:brightness-105 active:scale-[0.99]">
                {isSignup ? 'Buat akun' : 'Masuk'}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              {message && <p role="status" className="rounded-2xl bg-primary/10 px-4 py-3 text-xs leading-5 text-primary-ink">{message}</p>}
            </form>

            <div className="mt-7 text-center text-sm text-muted-foreground">
              {isSignup ? 'Sudah memiliki akun?' : 'Belum memiliki akun?'}{' '}
              <Link href={isSignup ? '/login' : '/signup'} className="font-semibold text-primary hover:underline">
                {isSignup ? 'Masuk' : 'Daftar sekarang'}
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Ruang kerja bisnis Anda, dikelola dengan aman
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Kelana. Field Sales OS.</p>
        </section>
      </div>
    </main>
  )
}
