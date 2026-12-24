'use client'
import { to } from '@/lib/to'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { Arrow } from './Card'

export function Navigation() {
  const path = usePathname(),
    [open, toggle] = useState(false),
    btn = useRef<HTMLButtonElement>(null)
  return (
    <nav
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          toggle(false)
          btn.current?.focus()
        }
      }}
    >
      <button
        ref={btn}
        className="toggle"
        aria-expanded={open}
        aria-controls="links"
        onClick={() => toggle(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <div id="links" className={open ? 'open' : ''}>
        {[
          ['Home', '/'],
          ['Projects', '/projects'],
          ['Divisions', '/#divisions'],
        ].map(([text, url]) => (
          <a
            key={url}
            href={to(url)}
            onClick={() => toggle(false)}
            aria-current={
              path === url || (url === '/projects' && path.startsWith('/projects/')) ? 'page' : undefined
            }
          >
            {text}
          </a>
        ))}
      </div>
      <a href={to('/contact')} className="outline">
        Contact <Arrow />
      </a>
    </nav>
  )
}
export function Intro() {
  const [show, set] = useState(false),
    ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash) return
    try {
      if (sessionStorage.getItem('intro')) return
    } catch {
      return
    }
    const start = requestAnimationFrame(() => {
      sessionStorage.setItem('intro', '1')
      set(true)
      ref.current?.showModal()
    })
    const timer = setTimeout(() => ref.current?.close(), 1150)
    return () => {
      cancelAnimationFrame(start)
      clearTimeout(timer)
    }
  }, [])
  return (
    <dialog ref={ref} onClose={() => set(false)}>
      {show && (
        <>
          <img src={to('/brand/SLIMETECH_Symbol.svg')} alt="" />
          <button onClick={() => ref.current?.close()}>Skip intro ↗</button>
        </>
      )}
    </dialog>
  )
}
export function Ticker({ items }: { items: string[] }) {
  const [stop, set] = useState(false)
  return (
    <div className="ticker label">
      <div className="belt">
        {[0, 1, 2].map((i) => (
          <div key={i} aria-hidden={i !== 0} style={{ animationPlayState: stop ? 'paused' : 'running' }}>
            {items.map((t, j) => (
              <span key={j}>{t}</span>
            ))}
          </div>
        ))}
      </div>
      <button aria-label={stop ? 'Play ticker' : 'Pause ticker'} onClick={() => set(!stop)}>
        {stop ? '▶' : 'Ⅱ'}
      </button>
    </div>
  )
}
