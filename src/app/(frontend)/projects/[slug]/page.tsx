import { to } from '@/lib/to'
import { getProjects, getProject } from '@/lib/data'
import { notFound } from 'next/navigation'
import { Arrow, Picture, Stats } from '../../Card'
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
  const teaser = p.visibility === 'teaser'
  const cover = typeof p.cover === 'object' ? p.cover : null
  const gallery = p.gallery?.filter((m) => typeof m === 'object' && m.id !== cover?.id) || []
  return (
    <article className={'wrap study ' + (teaser ? 'sealed' : '')}>
      <a className="label more" href={to('/projects')}>
        ← All projects
      </a>
      <div className="label codes">
        {p.codename}
        <span className="signal">{p.status}</span>
        {!teaser && p.year}
      </div>
      <h1>
        {p.title}
      </h1>
      <div className="abstract">
        <h2>{p.headline}</h2>
        <p>{p.summary}</p>
      </div>
      {p.disclaimer && <aside>{p.disclaimer}</aside>}
      {teaser && (
        <div className="redacted">
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <i aria-hidden="true" />
          <span className="label">No further information on record.</span>
        </div>
      )}
      <Picture media={cover} priority />
      {!teaser && (
        <>
          <div className="facts label">
            {p.client && <span>{p.client}</span>}
            {p.divisions?.map((d) => typeof d === 'object' && <span key={d.id}>{d.name}</span>)}
            {p.url && (
              <a href={p.url} className="more">
                Visit project <Arrow />
              </a>
            )}
          </div>
          <Stats items={p.metrics} />
          {p.sections?.map((s, i) => (
            <div key={s.id}>
              <section className="chapter">
                <h2>{s.heading}</h2>
                <p>{s.body}</p>
              </section>
              <Picture media={gallery[i]} />
            </div>
          ))}
          {gallery
            .slice(p.sections?.length || 0)
            .map((m) => typeof m === 'object' && <Picture key={m.id} media={m} />)}
          {p.models?.map((m) => typeof m === 'object' && <Viewer key={m.id} model={m} />)}
          {!!p.stack?.length && (
            <ul>
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </>
      )}
      {next && next.id !== p.id && (
        <a className="next" href={to('/projects/' + next.slug)}>
          <span className="label mark">Next project</span>
          <h2>
            {next.title} <Arrow />
          </h2>
        </a>
      )}
    </article>
  )
}
