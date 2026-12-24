import type { CollectionConfig } from 'payload'
import { anyone } from '../lib/access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image', plural: 'Images & video' },
  admin: { group: 'Content', description: 'Everything uploaded here is public, even before a project is published.' },
  access: { read: anyone },
  fields: [
    { name: 'alt', type: 'text', required: true, label: 'Description (for screen readers and Google)' },
    { name: 'caption', type: 'text' },
  ],
  upload: {
    staticDir: 'uploads/media',
    // No SVG: an uploaded SVG can carry scripts.
    mimeTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'video/mp4', 'video/webm'],
    imageSizes: [
      { name: 'thumb', width: 480, formatOptions: { format: 'webp', options: { quality: 78 } } },
      { name: 'card', width: 960, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'large', width: 1920, formatOptions: { format: 'webp', options: { quality: 82 } } },
    ],
    adminThumbnail: 'thumb',
    focalPoint: true,
  },
}
