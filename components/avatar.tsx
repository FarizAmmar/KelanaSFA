import Image from 'next/image'

import { cn } from '@/lib/utils'

const sizeClass = {
  xs: 'size-7',
  sm: 'size-9',
  md: 'size-11',
  lg: 'size-14',
  xl: 'size-20',
} as const

export function Avatar({
  src,
  alt,
  size = 'md',
  className,
}: {
  src: string
  alt: string
  size?: keyof typeof sizeClass
  className?: string
}) {
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 overflow-hidden rounded-full bg-primary/10 ring-2 ring-white/85 shadow-[0_8px_18px_-10px_rgba(23,35,68,0.5)]',
        sizeClass[size],
        className,
      )}
    >
      <Image src={src} alt={alt} width={160} height={160} className="size-full object-cover" />
    </span>
  )
}
