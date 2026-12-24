'use client'
import { Fragment, useSyncExternalStore } from 'react'
import { to } from '@/lib/to'

const subscribe = (update: () => void) => {
  addEventListener('popstate', update)
  addEventListener('division', update)
  return () => {
    removeEventListener('popstate', update)
    removeEventListener('division', update)
  }
}
const fromAddress = () => new URLSearchParams(location.search).get('division') || ''

// Filters in the browser, so it also works on hosting without a server (GitHub Pages).
export function ProjectList({
  divisions,
  projects,
}: {
  divisions: { name: string; slug: string }[]
  projects: { id: number; divisions: string[]; card: React.ReactNode }[]
}) {
  const asked = useSyncExternalStore(subscribe, fromAddress, () => '')
  const selected = divisions.some((d) => d.slug === asked) ? asked : ''
  const visible = projects.filter((p) => !selected || p.divisions.includes(selected))
  return (
    <>
      <nav className="filters" aria-label="Filter by division">
        {[{ name: 'All', slug: '' }, ...divisions].map((d) => {
          const href = to(d.slug ? '/projects?division=' + encodeURIComponent(d.slug) : '/projects')
          return (
            <a
              key={d.slug}
              href={href}
              aria-current={selected === d.slug ? 'true' : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return
                e.preventDefault()
                history.pushState(null, '', href)
                dispatchEvent(new Event('division'))
              }}
            >
              {d.name}
            </a>
          )
        })}
      </nav>
      <div className="grid">
        {visible.map((p) => (
          <Fragment key={p.id}>{p.card}</Fragment>
        ))}
        {!visible.length && <p>No projects in this division.</p>}
      </div>
    </>
  )
}
