import { getDivisions, getProjects } from '@/lib/data'
import { Row } from '../parts'
import { ProjectList } from './ProjectList'
export const metadata = { title: 'Projects' }
export default async function Projects() {
  const [projects, divisions] = await Promise.all([getProjects(), getDivisions()])
  return (
    <>
      <section className="black opening short">
        <h1>Projects</h1>
      </section>
      <section className="white listing">
        <ProjectList
          divisions={divisions.map((d) => ({ name: d.name, slug: d.slug || '' }))}
          projects={projects.map((p) => ({
            id: p.id,
            divisions: (p.divisions || []).map((d) => (typeof d === 'object' && d.slug) || ''),
            row: <Row p={p} level={2} />,
          }))}
        />
      </section>
    </>
  )
}
