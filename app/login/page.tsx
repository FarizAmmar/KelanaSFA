import type { Metadata } from 'next'

import { AuthPage } from '@/components/auth/auth-page'

export const metadata: Metadata = {
  title: 'Masuk',
  description: 'Masuk ke Kelana Field Sales OS untuk mengelola aktivitas tim lapangan.',
}

export default function LoginPage() {
  return <AuthPage mode="login" />
}
