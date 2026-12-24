import { getDivisions, getProjects } from '@/lib/data'
import { Card } from '../Card'
import { ProjectList } from './ProjectList'
export const metadata = { title: 'Projects' }
export default async function Projects() {
  const [projects, divisions] = await Promise.all([getProjects(), getDivisions()])
  return (
    <section className="wrap section index">
      <h1>
        Projects<em>.</em>
      </h1>
      <ProjectList
        divisions={divisions.map((d) => ({ name: d.name, slug: d.slug || '' }))}
        projects={projects.map((p) => ({
          id: p.id,
          divisions: (p.divisions || []).map((d) => (typeof d === 'object' && d.slug) || ''),
          card: <Card p={p} />,
        }))}
      />
    </section>
  )
}
