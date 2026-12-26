export function formatRupiah(value: number) {
  return `Rp ${new Intl.NumberFormat('id-ID').format(Math.round(value))}`
}

export function formatCompactRupiah(value: number) {
  const compact = new Intl.NumberFormat('id-ID', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)

  return `Rp ${compact}`
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('id-ID').format(value)
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`
}

export function formatDecimal(value: number) {
  return new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 }).format(value)
}

export function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  if (minutes === 0) return `${seconds} dtk`
  if (minutes < 60) return `${minutes} mnt`

  const hours = Math.floor(minutes / 60)
  return `${hours} jam ${minutes % 60} mnt`
}

export function formatClock(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const pad = (n: number) => String(n).padStart(2, '0')

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
}
