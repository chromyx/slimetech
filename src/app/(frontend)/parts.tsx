import { to } from '@/lib/to'
import type { Division, Media, Project } from '@/payload-types'

const STATUS: Record<Project['status'], string> = {
  live: 'Live',
  development: 'In development',
  prototype: 'Prototype',
  hackathon: 'Hackathon build',
  classified: 'Classified',
}
export const statusOf = (p: Project) => STATUS[p.status]
export const divisionsOf = (p: Project) =>
  (p.divisions || []).filter((d): d is Division => typeof d === 'object')

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 12h17M13 5l7 7-7 7" />
    </svg>
  )
}

export function Brand({ name }: { name: string }) {
  return (
    <a className="brand" href={to('/')}>
      <img src={to('/brand/SLIMETECH_Symbol_White.svg')} alt="" width="1000" height="1000" />
      {name}
    </a>
  )
}

export function Picture({
  media,
  sizes = '94vw',
  priority = false,
}: {
  media?: Media | number | null
  sizes?: string
  priority?: boolean
}) {
  if (!media || typeof media === 'number' || !media.url) return null
  const files = [media.sizes?.thumb, media.sizes?.card, media.sizes?.large, media].filter((s) => s?.width && s.url)
  return (
    <figure className={(media.height || 0) > (media.width || 0) ? 'tall' : undefined}>
      <img
        alt={media.alt}
        src={media.sizes?.large?.url || media.url}
        width={media.width || undefined}
        height={media.height || undefined}
        loading={priority ? 'eager' : 'lazy'}
        srcSet={
          Array.from(new Map(files.map((s) => [s?.width, s?.url + ' ' + s?.width + 'w'])).values()).join(', ') ||
          undefined
        }
        sizes={sizes}
      />
      {media.caption && <figcaption className="label">{media.caption}</figcaption>}
    </figure>
  )
}

// One project in the numbered index. The whole row is the link; the picture shows on hover and focus,
// or always where there is no pointer to hover with.
export function Row({ p, level = 3 }: { p: Project; level?: 2 | 3 }) {
  const Title = `h${level}` as const
  return (
    <li className="row grid">
      <span className="label code">{p.codename}</span>
      <div className="what">
        <Title>
          <a href={to('/projects/' + p.slug)}>{p.title}</a>
        </Title>
        <p>{p.headline}</p>
      </div>
      <div className="label meta">
        <span>
          {divisionsOf(p)
            .map((d) => d.name)
            .join(', ')}
        </span>
        <span>{statusOf(p)}</span>
      </div>
      <Picture media={p.cover} sizes="(min-width: 900px) 34vw, 92vw" />
    </li>
  )
}

export function Stats({ items }: { items: Project['metrics'] }) {
  return items?.length ? (
    <dl className="stats">
      {items.map((s) => (
        <div key={s.id}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  ) : null
}
