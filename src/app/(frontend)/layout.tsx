import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { getDivisions, getProjects, getSite } from '@/lib/data'
import { to } from '@/lib/to'
import { Navigation } from './Navigation'
import { Brand } from './parts'
import './site.css'

const sans = localFont({
  src: '../../../node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2',
  variable: '--sans',
  weight: '100 900',
})
const mono = localFont({
  src: '../../../node_modules/@fontsource-variable/roboto-mono/files/roboto-mono-latin-wght-normal.woff2',
  variable: '--mono',
  weight: '100 700',
})
const wordmark = localFont({
  src: '../../../node_modules/@fontsource/michroma/files/michroma-latin-400-normal.woff2',
  variable: '--wordmark',
  weight: '400',
})
export const dynamic = 'force-dynamic'
export const viewport: Viewport = { themeColor: '#0B0B0B' }
export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return {
    metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
    title: { default: site.name + ' | ' + site.slogan, template: '%s | ' + site.name },
    description: site.description,
    icons: to('/favicon.svg'),
    openGraph: { siteName: site.name, images: '/brand/og.png' },
    twitter: { card: 'summary_large_image' },
  }
}
export default async function Layout({ children }: { children: React.ReactNode }) {
  const [s, projects, divisions] = await Promise.all([getSite(), getProjects(), getDivisions()])
  return (
    <html lang="en" className={[sans, mono, wordmark].map((f) => f.variable).join(' ')}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="bar">
          <Brand name={s.name} />
          <Navigation name={s.name} />
        </header>
        <main id="main">{children}</main>
        <footer className="grid">
          <a className="logo" href={to('/')}>
            <img src={to('/brand/SLIMETECH_Primary_For_Dark.svg')} alt={s.name + ', home'} width="2400" height="900" />
          </a>
          <nav aria-labelledby="f-projects">
            <h2 id="f-projects" className="label">
              Projects
            </h2>
            {projects.map((p) => (
              <a key={p.id} href={to('/projects/' + p.slug)}>
                {p.title}
              </a>
            ))}
          </nav>
          <nav aria-labelledby="f-divisions">
            <h2 id="f-divisions" className="label">
              Divisions
            </h2>
            {divisions.map((d) => (
              <a key={d.id} href={to('/projects?division=' + encodeURIComponent(d.slug || ''))}>
                {d.name}
              </a>
            ))}
          </nav>
          <nav aria-labelledby="f-company">
            <h2 id="f-company" className="label">
              Company
            </h2>
            <a href={to('/contact')}>Contact</a>
            {s.contactEmail && <a href={'mailto:' + s.contactEmail}>{s.contactEmail}</a>}
            {s.socials?.map((x) => (
              <a key={x.id} href={x.url}>
                {x.label}
              </a>
            ))}
          </nav>
          <p className="label legal">
            <span>
              © {new Date().getFullYear()} {s.name}
            </span>
            {s.founder && <span>Founded by {s.founder}</span>}
            {s.location && <span>{s.location}</span>}
          </p>
        </footer>
      </body>
    </html>
  )
}
