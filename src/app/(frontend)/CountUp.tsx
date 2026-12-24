'use client'
import { useEffect, useRef, useState } from 'react'

// Counts up once when it comes into view. Values that are not whole numbers ("1st place", "15.5 MW") stay as they are.
export function CountUp({ value }: { value: string }) {
  const el = useRef<HTMLSpanElement>(null)
  const [, digits, suffix] = value.match(/^(\d[\d,]*)(\D*)$/) || []
  const target = digits ? Number(digits.replaceAll(',', '')) : 0
  const [shown, show] = useState<number | null>(null)
  useEffect(() => {
    if (!el.current || target < 10 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return
      observer.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 900)
        show(t < 1 ? Math.round(target * (1 - (1 - t) ** 4)) : null)
        if (t < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    observer.observe(el.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target])
  return <span ref={el}>{shown === null ? value : shown.toLocaleString('en-US') + suffix}</span>
}
