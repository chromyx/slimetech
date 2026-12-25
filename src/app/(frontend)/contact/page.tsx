import { getHome, getSite } from '@/lib/data'
import ContactForm from './ContactForm'
export async function generateMetadata() {
  return { title: 'Contact', description: (await getHome()).contactText }
}
export default async function Contact() {
  const [h, s] = await Promise.all([getHome(), getSite()])
  return (
    <section className="black opening contact">
      <div>
        <h1>{h.contactTitle || 'Contact'}</h1>
        <p>{h.contactText}</p>
        {s.location && <p>{s.location}</p>}
      </div>
      {/* A static copy has no server to receive the form: offer email instead. */}
      {process.env.STATIC_SITE !== '1' ? (
        <ContactForm />
      ) : s.contactEmail ? (
        <a className="button red" href={'mailto:' + s.contactEmail}>
          {s.contactEmail}
        </a>
      ) : (
        <p>Contact details will be published here soon.</p>
      )}
    </section>
  )
}
