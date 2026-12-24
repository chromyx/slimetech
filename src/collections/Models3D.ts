import type { CollectionConfig } from 'payload'
import { anyone } from '../lib/access'

export const Models3D: CollectionConfig = {
  slug: 'models3d',
  labels: { singular: '3D model', plural: '3D models' },
  admin: { group: 'Content', description: 'GLB files for the hologram viewer. Public: never upload an unfiled design.' },
  access: { read: anyone },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'poster', type: 'upload', relationTo: 'media', admin: { description: 'Shown while loading and on weak phones' } },
    { name: 'scale', type: 'number', defaultValue: 1, required: true, admin: { description: 'KiCad exports are in metres: use 1000' } },
    { name: 'upAxis', type: 'select', defaultValue: 'y', required: true, options: ['y', 'z'] },
  ],
  upload: { staticDir: 'uploads/models', mimeTypes: ['model/gltf-binary'] },
}
