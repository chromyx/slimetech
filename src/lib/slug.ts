import type { Field } from 'payload'

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const slugField = (from: string): Field => ({
  name: 'slug',
  type: 'text',
  unique: true,
  index: true,
  admin: { position: 'sidebar', description: 'Address of the page. Left empty, it is made from the title.' },
  hooks: { beforeValidate: [({ value, data }) => slugify(String(value || data?.[from] || ''))] },
})
