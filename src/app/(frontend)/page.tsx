import { getDivisions, getHome, getProjects } from '@/lib/data'
import { to } from '@/lib/to'
import type { Media } from '@/payload-types'
import { Arrow, divisionsOf, Picture, Row, Stats, statusOf } from './parts'
import { Viewer } from './Viewer'

// Roughly how wide a name is, in ems of the flagship headline, so it can be set across the full page
const ems = (name: string) =>
  [...name].reduce((sum, c) => sum + (/[iljtfrI. ]/.test(c) ? 0.272 : /[mwMW]/.test(c) ? 0.827 : 0.522), 0)

export default async function Home() {
  const [h, projects, divisions] = await Promise.all([getHome(), getProjects(), getDivisions()])
  const flagship = projects.find((p) => p.featured)
  const phone = flagship?.gallery?.find(
    (m): m is Media => typeof m === 'object' && (m.height || 0) > (m.width || 0),
  )
  const others = projects.filter((p) => p !== flagship)
  return (
    <>
      <section className="black hero">
        {h.heroModel && typeof h.heroModel === 'object' && <Viewer model={h.heroModel} hero />}
        <h1>{h.heroTitle}</h1>
        <div className="grid">
          <p>{h.heroText}</p>
          <a className="button" href={to('/projects')}>
            View projects
          </a>
        </div>
      </section>

      {flagship && (
        <section aria-labelledby="flagship">
          <div className="white flagship">
            <div className="label facts">
              <span>{flagship.codename}</span>
              {divisionsOf(flagship).map((d) => (
                <span key={d.id}>{d.name}</span>
              ))}
              <span>{statusOf(flagship)}</span>
              {flagship.year && <span>{flagship.year}</span>}
            </div>
            <h2 id="flagship" style={{ '--ems': ems(flagship.title).toFixed(2) } as React.CSSProperties}>
              {flagship.title}
            </h2>
            <div className="grid">
              <p>{flagship.headline}</p>
              <a className="button" href={to('/projects/' + flagship.slug)}>
                Read the case study <Arrow />
              </a>
            </div>
          </div>
          <div className="black screen">
            <div className="wide">
              <Picture media={flagship.cover} />
            </div>
            {phone && (
              <div className="phone">
                <Picture media={phone} />
              </div>
            )}
          </div>
        </section>
      )}

      <section className="white" aria-labelledby="projects">
        <h2 id="projects" className="tag">
          Projects
        </h2>
        <ol className="index">
          {others.map((p) => (
            <Row key={p.id} p={p} />
          ))}
        </ol>
      </section>

      <section className="black" id="divisions" aria-labelledby="divisions-title">
        <h2 id="divisions-title" className="tag">
          Divisions
        </h2>
        {divisions.map((d) => (
          <details key={d.id} name="division">
            <summary className="grid">
              <span className="label">{d.code}</span>
              <h3>{d.name}</h3>
              <span className="tagline">{d.tagline}</span>
            </summary>
            <div className="grid services">
              <div>
                <p>{d.description}</p>
                <a className="link" href={to('/projects?division=' + encodeURIComponent(d.slug || ''))}>
                  {d.name} projects <Arrow />
                </a>
              </div>
              <ul>
                {d.capabilities?.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </section>

      <section className="white manifesto" aria-label="Manifesto">
        <h2>
          {h.manifestoTitle} <span>{h.manifesto}</span>
        </h2>
        <Stats items={h.stats} />
      </section>

      <section className="black call">
        <h2>{h.contactTitle}</h2>
        <a className="button red" href={to('/contact')}>
          Contact us
        </a>
      </section>
    </>
  )
}
