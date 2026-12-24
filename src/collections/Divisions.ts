import type { CollectionConfig } from 'payload'
import { publishedOrLoggedIn } from '../lib/access'
import { slugField } from '../lib/slug'

export const Divisions: CollectionConfig = {
  slug: 'divisions',
  admin: { group: 'Content', useAsTitle: 'name', defaultColumns: ['code', 'name', 'published'] },
  defaultSort: 'order',
  access: { read: publishedOrLoggedIn },
  fields: [
    { name: 'name', type: 'text', required: true },
    slugField('name'),
    { name: 'code', type: 'text', required: true, admin: { description: 'Short technical label, e.g. ST-01' } },
    { name: 'tagline', type: 'text', required: true },
    { name: 'description', type: 'textarea', required: true },
    { name: 'capabilities', type: 'text', hasMany: true },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    { name: 'published', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
  ],
}
