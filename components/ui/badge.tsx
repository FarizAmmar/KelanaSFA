import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center justify-center gap-1.5 rounded-full border border-transparent px-2.5 py-1 text-xs font-semibold leading-none whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'bg-primary/10 text-primary-ink',
        secondary: 'bg-secondary text-secondary-foreground',
        success: 'bg-success/12 text-success-ink',
        warning: 'bg-warning/15 text-warning-ink',
        destructive: 'bg-destructive/10 text-destructive',
        outline: 'border-border bg-transparent text-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

type BadgeProps = ComponentProps<'span'> & VariantProps<typeof badgeVariants>

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { badgeVariants }
