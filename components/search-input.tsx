import { Search } from 'lucide-react'
import type { ComponentProps } from 'react'

export function SearchInput({ onValueChange, ...props }: Omit<ComponentProps<'input'>, 'onChange' | 'type' | 'className'> & { onValueChange: (value: string) => void }) {
  return (
    <>
      <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      <input {...props} type="search" onChange={(event) => onValueChange(event.target.value)} className="field h-10 pr-4 pl-10" />
    </>
  )
}
