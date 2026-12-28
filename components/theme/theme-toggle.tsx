'use client'

import { Monitor, Moon, Sun } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTheme } from '@/components/theme/theme-provider'

const themeOptions = [
  { value: 'light' as const, label: 'Tema terang', icon: Sun },
  { value: 'dark' as const, label: 'Tema gelap', icon: Moon },
  { value: 'system' as const, label: 'Ikuti sistem', icon: Monitor },
]

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const currentIndex = themeOptions.findIndex((option) => option.value === theme)
  const current = themeOptions[currentIndex] ?? themeOptions[2]
  const Icon = current.icon
  const next = themeOptions[(currentIndex + 1) % themeOptions.length]

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label={`${current.label}. Ganti ke ${next.label.toLowerCase()}`}
      title={`${current.label} · klik untuk ${next.label.toLowerCase()}`}
      onClick={() => setTheme(next.value)}
    >
      <Icon aria-hidden="true" />
    </Button>
  )
}
