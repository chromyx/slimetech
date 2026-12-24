import { getHome, getSite } from '@/lib/data'
import { Arrow } from '../Card'
import ContactForm from './ContactForm'
export async function generateMetadata() {
  return { title: 'Contact', description: (await getHome()).contactText }
}
export default async function Contact() {
  const [h, s] = await Promise.all([getHome(), getSite()])
  return (
    <section className="wrap section contact">
      <div>
        <div className="label mark">Contact</div>
        <h1>{h.contactTitle || 'Contact'}</h1>
        <p>{h.contactText}</p>
        {s.contactEmail && <a href={'mailto:' + s.contactEmail}>{s.contactEmail}</a>}
        {s.location && <p>{s.location}</p>}
      </div>
      {/* A static copy has no server to receive the form: offer email instead. */}
      {process.env.STATIC_SITE !== '1' ? (
        <ContactForm />
      ) : s.contactEmail ? (
        <div>
          <a className="solid" href={'mailto:' + s.contactEmail}>
            Write to us <Arrow />
          </a>
        </div>
      ) : (
        <p>Contact details will be published here soon.</p>
      )}
    </section>
  )
}
