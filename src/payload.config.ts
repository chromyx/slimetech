import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Divisions } from './collections/Divisions'
import { Media } from './collections/Media'
import { Messages } from './collections/Messages'
import { Models3D } from './collections/Models3D'
import { Projects } from './collections/Projects'
import { Users } from './collections/Users'
import { contact } from './endpoints/contact'
import { Home } from './globals/Home'
import { Site } from './globals/Site'
import { migrations } from './migrations'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const origins = (process.env.CORS_ORIGINS || '').split(',').map((o) => o.trim()).filter(Boolean)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' | Slime Tech' },
  },
  collections: [Projects, Divisions, Media, Models3D, Messages, Users],
  globals: [Home, Site],
  endpoints: [contact],
  cors: origins,
  editor: lexicalEditor(),
  graphQL: { disable: true },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  // Tables change only through migrations, the same way here and on the server.
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URL || 'file:./data/slimetech.db' },
    push: false,
    prodMigrations: migrations,
  }),
  sharp,
})
