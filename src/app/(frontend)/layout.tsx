import { to } from '@/lib/to'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { getSite } from '@/lib/data'
import { Navigation } from './Navigation'
import './plain.css'

const display = localFont({
  src: '../../../node_modules/@fontsource/michroma/files/michroma-latin-400-normal.woff2',
  variable: '--display',
})
const body = localFont({
  src: '../../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--body',
  weight: '100 900',
})
const sub = localFont({
  src: '../../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2',
  variable: '--sub',
  weight: '100 900',
})
const mono = localFont({
  src: '../../../node_modules/@fontsource-variable/roboto-mono/files/roboto-mono-latin-wght-normal.woff2',
  variable: '--mono',
  weight: '100 700',
})
export const dynamic = 'force-dynamic'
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
  const s = await getSite()
  return (
    <html lang="en" className={[display.variable, body.variable, sub.variable, mono.variable].join(' ')}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="wrap" id="top">
          <a className="logo" href={to('/')}>
            <img alt={s.name} src={to('/brand/SLIMETECH_Primary_For_Dark.svg')} />
          </a>
          <Navigation />
        </header>
        <main id="main">{children}</main>
        <footer className="wrap">
          <a href={to('/')} className="logo">
            <img alt={s.name} src={to('/brand/SLIMETECH_Primary_For_Dark.svg')} />
          </a>
          <div>
            {s.slogan}
            {s.founder && <small>Founded by {s.founder}</small>}
          </div>
          <div>
            {s.contactEmail && <a href={'mailto:' + s.contactEmail}>{s.contactEmail}</a>}
            {s.socials?.map((x) => (
              <a key={x.id} href={x.url}>
                {x.label}
              </a>
            ))}
          </div>
          <a href="#top" className="label">
            Back to top ↑
          </a>
        </footer>
      </body>
    </html>
  )
}
