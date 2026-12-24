import { to } from '@/lib/to'
import { Fragment } from 'react'
import { getDivisions, getHome, getProjects } from '@/lib/data'
import { Arrow, Card, Stats } from './Card'
import { Intro, Ticker } from './Navigation'
import { Viewer } from './Viewer'
export default async function Home() {
  const [h, projects, divisions] = await Promise.all([getHome(), getProjects(), getDivisions()])
  const model = h.heroModel
  return (
    <>
      <Intro />
      <section className="hero wrap">
        <div className="lead">
          <div className="label mark">{divisions.map((d) => d.name).join('  /  ')}</div>
          <h1>
            {h.heroTitle.split(' ').map((word, i) => (
              <Fragment key={i}>
                <span className="wipe" style={{ animationDelay: i * 90 + 'ms' }}>
                  {word}
                </span>{' '}
              </Fragment>
            ))}
          </h1>
          <p>{h.heroText}</p>
          <a className="solid" href={to('/projects')}>
            Explore projects <Arrow />
          </a>
        </div>
        {model && typeof model === 'object' && <Viewer model={model} hero />}
        <a href="#featured" className="scroll label">
          <span>↓</span> Scroll to explore
        </a>
      </section>
      {!!h.ticker?.length && <Ticker items={h.ticker} />}
      <section className="wrap section" id="featured">
        <div className="line">
          <h2>
            Featured projects.
          </h2>
          <a className="label more" href={to('/projects')}>
            View all <Arrow />
          </a>
        </div>
        <div className="grid">
          {projects
            .filter((p) => p.featured)
            .map((p) => (
              <Card key={p.id} p={p} />
            ))}
        </div>
      </section>
      <section id="divisions" className="wrap section">
        <h2>
          Divisions.
        </h2>
        {divisions.map((d) => (
          <details key={d.id}>
            <summary>
              <span className="label">{d.code}</span>
              <strong>{d.name}</strong>
              <span>{d.tagline}</span>
            </summary>
            <div className="detail">
              <p>{d.description}</p>
              <ul>
                {d.capabilities?.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <a className="more label" href={to('/projects?division=' + encodeURIComponent(d.slug || ''))}>
                View projects <Arrow />
              </a>
            </div>
          </details>
        ))}
      </section>
      <section className="wrap section mission">
        <div className="label mark">Manifesto</div>
        <h2>{h.manifestoTitle}</h2>
        <p>{h.manifesto}</p>
        <Stats items={h.stats} />
      </section>
      <section className="wrap section call">
        <h2>{h.contactTitle}</h2>
        <p>{h.contactText}</p>
        <a className="solid" href={to('/contact')}>
          Contact <Arrow />
        </a>
      </section>
    </>
  )
}
