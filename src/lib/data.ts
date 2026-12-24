// The only file pages need for content. Drafts never come through: visitors' access rules apply.
import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

const db = () => getPayload({ config })
const asVisitor = { overrideAccess: false, depth: 2 } as const

export const getSite = cache(async () => (await db()).findGlobal({ slug: 'site', ...asVisitor }))
export const getHome = cache(async () => (await db()).findGlobal({ slug: 'home', ...asVisitor }))
export const getDivisions = cache(async () => (await (await db()).find({ collection: 'divisions', sort: 'order', pagination: false, ...asVisitor })).docs)
export const getProjects = cache(async () => (await (await db()).find({ collection: 'projects', sort: 'order', pagination: false, ...asVisitor })).docs)
export const getProject = cache(
  async (slug: string) => (await (await db()).find({ collection: 'projects', where: { slug: { equals: slug } }, limit: 1, ...asVisitor })).docs[0],
)
