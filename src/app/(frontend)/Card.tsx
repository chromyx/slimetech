import { to } from '@/lib/to'
import { CountUp } from './CountUp'
import type { Media, Project } from '@/payload-types'
export function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M7 7h10v10M7 17 17 7" />
    </svg>
  )
}
export function Picture({
  media,
  small = false,
  priority = false,
}: {
  media?: Media | number | null
  small?: boolean
  priority?: boolean
}) {
  if (!media || typeof media === 'number' || !media.url) return null
  const m = media,
    sizes = [m.sizes?.thumb, m.sizes?.card, m.sizes?.large, m].filter((s) => s?.width && s.url)
  return (
    <figure>
      <div className="frame">
        <img
          alt={m.alt}
          src={(small ? m.sizes?.card : m.sizes?.large)?.url || media.url}
          width={m.width || undefined}
          height={m.height || undefined}
          loading={priority ? 'eager' : 'lazy'}
          srcSet={
            Array.from(new Map(sizes.map((s) => [s?.width, s?.url + ' ' + s?.width + 'w'])).values()).join(
              ', ',
            ) || undefined
          }
          sizes={small ? '(min-width: 800px) 44vw, 92vw' : '90vw'}
        />
      </div>
      {m.caption && <figcaption>{m.caption}</figcaption>}
    </figure>
  )
}
export function Card({ p }: { p: Project }) {
  return (
    <article className={'card ' + p.visibility}>
      <a href={to('/projects/' + p.slug)}>
        <div className="line label">
          <span>{p.codename}</span>
          <span className="signal">{p.status}</span>
        </div>
        <Picture media={p.cover} small />
        <h3>
          {p.title}
          <Arrow />
        </h3>
        <p>{p.headline}</p>
      </a>
    </article>
  )
}
export function Stats({ items }: { items: Project['metrics'] }) {
  return items?.length ? (
    <dl>
      {items.map((s) => (
        <div key={s.id}>
          <dt>
            <CountUp value={s.value} />
          </dt>
          <dd>{s.label}</dd>
        </div>
      ))}
    </dl>
  ) : null
}
