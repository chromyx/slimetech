import { notFound } from 'next/navigation'
import { getProject, getProjects } from '@/lib/data'
import { to } from '@/lib/to'
import type { Media, Models3D } from '@/payload-types'
import { Arrow, divisionsOf, Picture, Stats, statusOf } from '../../parts'
import { Viewer } from '../../Viewer'

type Props = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props) {
  const p = await getProject((await params).slug)
  if (!p) return { title: 'Project not found' }
  const image = typeof p.cover === 'object' ? p.cover?.url : null
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, images: image ? new URL(image, process.env.SITE_URL || 'http://localhost:3000') : '/brand/og.png' },
  }
}
export default async function ProjectPage({ params }: Props) {
  const p = await getProject((await params).slug)
  if (!p) notFound()
  const list = await getProjects(),
    next = list[(list.findIndex((x) => x.id === p.id) + 1) % list.length]
  const full = p.visibility !== 'teaser'
  const cover = typeof p.cover === 'object' ? p.cover : null
  const models = full ? (p.models || []).filter((m): m is Models3D => typeof m === 'object') : []
  // The 3D view already shows its own still picture
  const shown = new Set([cover?.id, ...models.map((m) => (typeof m.poster === 'object' ? m.poster?.id : m.poster))])
  const gallery = full ? (p.gallery || []).filter((m): m is Media => typeof m === 'object' && !shown.has(m.id)) : []
  const facts = [
    ['Status', statusOf(p)],
    ['Division', divisionsOf(p).map((d) => d.name).join(', ')],
    ['Client', full && p.client],
    ['Year', full && p.year],
  ].filter((f): f is [string, string] => Boolean(f[1]))
  return (
    <article>
      <section className="black opening brief">
        <p className="label">{p.codename}</p>
        <h1>{p.title}</h1>
        <div className="grid">
          <div className="purpose">
            <p>{p.headline}</p>
            <p>{p.summary}</p>
            {full && p.url && (
              <a className="button" href={p.url}>
                Visit {p.url.replace(/^https?:\/\/(www\.)?|\/$/g, '')}
              </a>
            )}
          </div>
          <dl className="sheet label">
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            {p.disclaimer && (
              <div>
                <dt>Note</dt>
                <dd>{p.disclaimer}</dd>
              </div>
            )}
          </dl>
        </div>
        <Picture media={cover} priority />
        {!full && <p className="label">No further information on record.</p>}
      </section>

      {full && !!p.sections?.length && (
        <section className="white briefing">
          {p.sections.map((s) => (
            <div key={s.id} className="grid chapter">
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </div>
          ))}
        </section>
      )}

      {!!(gallery.length + models.length) && (
        <section className="black evidence" aria-label="Pictures">
          {models.map((m) => (
            <Viewer key={m.id} model={m} />
          ))}
          {gallery.map((m) => (
            <Picture key={m.id} media={m} />
          ))}
        </section>
      )}

      {full && !!(p.metrics?.length || p.stack?.length) && (
        <section className="white record" aria-label="Numbers and technology">
          <Stats items={p.metrics} />
          {!!p.stack?.length && (
            <div className="grid chapter">
              <h2>Built with</h2>
              <p>{p.stack.join(', ')}</p>
            </div>
          )}
        </section>
      )}

      {next && next.id !== p.id && (
        <a className="black next" href={to('/projects/' + next.slug)}>
          <span className="label">Next project</span>
          <h2>
            {next.title} <Arrow />
          </h2>
        </a>
      )}
    </article>
  )
}
