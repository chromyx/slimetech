'use client'
import { useEffect, useRef, useState } from 'react'
import type { Models3D } from '@/payload-types'

// In the hero it stays behind the text: dimmer, slower, no controls, and phones only get the still picture.
export function Viewer({ model, hero = false }: { model: Models3D; hero?: boolean }) {
  const poster = typeof model.poster === 'object' ? model.poster : null
  const canvas = useRef<HTMLCanvasElement>(null)
  const [ready, set] = useState(false)
  const [mode, change] = useState<'auto' | 'prompt' | 'load' | 'fallback'>('auto')
  const [expanded, expand] = useState(false)
  useEffect(() => {
    const el = canvas.current!,
      motion = matchMedia('(prefers-reduced-motion: reduce)')
    const phone = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
    if (
      !model.url ||
      motion.matches ||
      phone.connection?.saveData ||
      (((phone.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4) && innerWidth < 900)
    )
      return
    if (mode === 'fallback') return
    if (innerWidth < 900 && mode !== 'load' && poster?.url) {
      if (hero) return
      change('prompt')
      return
    }
    const controller = new AbortController()
    let started = false
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return
      started = true
      if (!el.getContext('webgl2', { antialias: true, alpha: true, failIfMajorPerformanceCaveat: true }))
        return change('fallback')
      import('./hologram')
        .then(({ mount }) => mount(el, model, controller.signal, () => set(true), hero))
        .catch(() => change('fallback'))
    })
    observer.observe(el)
    const stop = () => {
      if (motion.matches) {
        controller.abort()
        observer.disconnect()
        set(false)
      }
    }
    motion.addEventListener('change', stop)
    return () => {
      motion.removeEventListener('change', stop)
      observer.disconnect()
      controller.abort()
    }
  }, [model, mode, poster, hero])
  return (
    <figure className={'viewer ' + (hero ? 'behind ' : '') + (ready ? 'ready' : '')}>
      <div className="viewport">
        {poster?.url && (
          <img
            src={poster.sizes?.card?.url || poster.url}
            alt={ready ? '' : poster.alt}
            fetchPriority={hero ? 'high' : 'auto'}
            loading={hero ? 'eager' : 'lazy'}
          />
        )}
        <canvas
          ref={canvas}
          data-expanded={expanded}
          aria-label={model.title}
          role="img"
          aria-hidden={!ready}
        />
      </div>
      {!hero && (
        <figcaption className="label">
          <span>{poster?.caption || model.title}</span>
          {mode === 'prompt' && <button onClick={() => change('load')}>View in 3D</button>}
          {mode === 'load' && !ready && <span role="status">Loading 3D…</span>}
          {ready && (
            <button aria-pressed={expanded} onClick={() => expand(!expanded)}>
              Separate parts
            </button>
          )}
        </figcaption>
      )}
    </figure>
  )
}
