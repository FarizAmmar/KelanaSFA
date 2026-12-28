'use client'

import { Monitor, Moon, Sun } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTheme } from '@/components/theme/theme-provider'

const options = [
  { value: 'light' as const, label: 'Tema terang', icon: Sun },
  { value: 'dark' as const, label: 'Tema gelap', icon: Moon },
  { value: 'system' as const, label: 'Ikuti sistem', icon: Monitor },
]

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const index = options.findIndex((option) => option.value === theme)
  const current = options[index] ?? options[2]
  const next = options[(index + 1) % options.length]
  const Icon = current.icon

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={`${current.label}. Ganti ke ${next.label.toLowerCase()}`}
      title={`${current.label} · klik untuk ${next.label.toLowerCase()}`}
      onClick={() => setTheme(next.value)}
    >
      <Icon aria-hidden="true" />
    </Button>
  )
}
