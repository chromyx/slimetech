import { getProjects } from '@/lib/data'
export const dynamic = 'force-dynamic'
export default async function sitemap() {
  const base = process.env.SITE_URL || 'http://localhost:3000'
  return [
    ...['/', '/projects', '/contact'].map((path) => ({ url: base + path })),
    ...(await getProjects())
      .filter((p) => p.slug)
      .map((p) => ({ url: base + '/projects/' + p.slug, lastModified: p.updatedAt })),
  ]
}
