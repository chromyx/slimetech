import { to } from '@/lib/to'
export default function Missing() {
  return (
    <section className="black opening">
      <p className="label">404</p>
      <h1>This page does not exist.</h1>
      <a href={to('/projects')} className="button">
        View projects
      </a>
    </section>
  )
}
