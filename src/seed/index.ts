import config from '@payload-config'
import path from 'path'
import { getPayload } from 'payload'
import * as content from './content'

const payload = await getPayload({ config })
const assets = path.resolve('seed-assets')

type Slug = 'media' | 'models3d' | 'divisions' | 'projects'
const find = async (collection: Slug, field: string, value: string) =>
  (await payload.find({ collection, where: { [field]: { equals: value } }, limit: 1, depth: 0 })).docs[0]?.id as number | undefined

const media: Record<string, number> = {}
for (const [file, data] of Object.entries(content.images))
  media[file] = (await find('media', 'filename', file)) ?? (await payload.create({ collection: 'media', data, filePath: path.join(assets, 'images', file) })).id

const models: Record<string, number> = {}
for (const { file, poster, ...data } of content.models)
  models[file] =
    (await find('models3d', 'filename', file)) ??
    (await payload.create({ collection: 'models3d', data: { ...data, poster: media[poster] }, filePath: path.join(assets, 'models', file) })).id

const divisions: Record<string, number> = {}
for (const data of content.divisions)
  divisions[data.slug] = (await find('divisions', 'slug', data.slug)) ?? (await payload.create({ collection: 'divisions', data: { ...data, published: true } })).id

for (const p of content.projects) {
  if (await find('projects', 'slug', p.slug)) continue
  await payload.create({
    collection: 'projects',
    data: { ...p, divisions: p.divisions.map((d) => divisions[d]), cover: media[p.cover], gallery: p.gallery.map((g) => media[g]), models: p.models.map((m) => models[m]) },
  })
}

if (!(await payload.findGlobal({ slug: 'home', depth: 0 })).heroText)
  await payload.updateGlobal({ slug: 'home', data: { ...content.home, heroModel: models[content.home.heroModel] } })
if (!(await payload.findGlobal({ slug: 'site', depth: 0 })).updatedAt) await payload.updateGlobal({ slug: 'site', data: content.site })

payload.logger.info('Content is in place.')
process.exit(0)
