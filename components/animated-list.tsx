'use client'

import { stagger, waapi } from 'animejs'
import { useEffect, useRef, type ComponentProps } from 'react'

/** <ul> that replays a soft stagger when `animationKey` changes (not on first load). */
export function AnimatedList({ animationKey, ...props }: ComponentProps<'ul'> & { animationKey: string }) {
  const ref = useRef<HTMLUListElement>(null)
  const previous = useRef(animationKey)

  useEffect(() => {
    if (previous.current === animationKey) return
    previous.current = animationKey
    const list = ref.current
    if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    waapi.animate(Array.from(list.children) as HTMLElement[], {
      opacity: [0, 1],
      translate: ['0 12px', '0 0'],
      delay: stagger(40),
      duration: 400,
    })
  }, [animationKey])

  return <ul ref={ref} {...props} />
}
