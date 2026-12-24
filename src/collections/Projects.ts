import type { CollectionConfig } from 'payload'
import { publishedOrLoggedIn } from '../lib/access'
import { slugField } from '../lib/slug'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: { group: 'Content', useAsTitle: 'title', defaultColumns: ['title', 'status', 'visibility', 'featured', 'published'] },
  defaultSort: 'order',
  access: { read: publishedOrLoggedIn },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    { name: 'codename', type: 'text', admin: { description: 'Technical label shown next to the title, e.g. ST-P01' } },
    { name: 'headline', type: 'text', required: true, admin: { description: 'One line, for cards and the top of the page' } },
    { name: 'summary', type: 'textarea', required: true },
    {
      name: 'visibility',
      type: 'select',
      required: true,
      defaultValue: 'full',
      options: [
        { label: 'Full case study', value: 'full' },
        { label: 'Teaser (classified, no details)', value: 'teaser' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'development',
      options: [
        { label: 'Live', value: 'live' },
        { label: 'In development', value: 'development' },
        { label: 'Prototype', value: 'prototype' },
        { label: 'Hackathon build', value: 'hackathon' },
        { label: 'Classified', value: 'classified' },
      ],
    },
    { name: 'divisions', type: 'relationship', relationTo: 'divisions', hasMany: true },
    { name: 'client', type: 'text' },
    { name: 'year', type: 'text' },
    { name: 'url', type: 'text', label: 'Live address' },
    {
      name: 'metrics',
      type: 'array',
      admin: { description: 'Only numbers you can prove.' },
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
    {
      name: 'sections',
      type: 'array',
      fields: [
        { name: 'heading', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
    { name: 'stack', type: 'text', hasMany: true },
    { name: 'disclaimer', type: 'text', admin: { description: 'Shown next to the project, e.g. "Modelled output, not measured"' } },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true },
    { name: 'models', type: 'upload', relationTo: 'models3d', hasMany: true, label: '3D models' },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    { name: 'published', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
}
