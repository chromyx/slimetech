import type { GlobalConfig } from 'payload'
import { anyone } from '../lib/access'

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Home page',
  admin: { group: 'Content' },
  access: { read: anyone },
  fields: [
    { name: 'heroTitle', type: 'text', required: true, defaultValue: "Engineering what's next." },
    { name: 'heroText', type: 'textarea' },
    { name: 'heroModel', type: 'upload', relationTo: 'models3d' },
    { name: 'ticker', type: 'text', hasMany: true },
    { name: 'manifestoTitle', type: 'text' },
    { name: 'manifesto', type: 'textarea' },
    {
      name: 'stats',
      type: 'array',
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
    { name: 'contactTitle', type: 'text' },
    { name: 'contactText', type: 'textarea' },
  ],
}
