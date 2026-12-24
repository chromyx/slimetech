import { to } from '@/lib/to'
import { Arrow } from './Card'
export default function Missing() {
  return (
    <section className="wrap section missing">
      <div className="label mark">Page not found</div>
      <h1>
        404<em>.</em>
      </h1>
      <a href={to('/')} className="solid">
        Return home <Arrow />
      </a>
    </section>
  )
}
