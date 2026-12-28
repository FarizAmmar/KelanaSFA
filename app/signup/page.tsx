import type { Metadata } from 'next'

import { AuthPage } from '@/components/auth/auth-page'

export const metadata: Metadata = {
  title: 'Buat Akun',
  description: 'Buat akun Kelana Field Sales OS untuk mulai mengelola tim sales.',
}

export default function SignupPage() {
  return <AuthPage mode="signup" />
}
