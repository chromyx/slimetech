import type { GlobalConfig } from 'payload'
import { anyone } from '../lib/access'

export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Company',
  admin: { group: 'Settings' },
  access: { read: anyone },
  fields: [
    { name: 'name', type: 'text', required: true, defaultValue: 'Slime Tech' },
    { name: 'slogan', type: 'text', required: true, defaultValue: "Engineering what's next." },
    { name: 'description', type: 'textarea', required: true, defaultValue: 'Slime Tech designs and builds software, engineering and automation systems.', admin: { description: 'Google and link previews' } },
    { name: 'founder', type: 'text', defaultValue: 'B.SH', admin: { description: 'Shown as initials only' } },
    { name: 'contactEmail', type: 'email', admin: { description: 'Empty = not shown anywhere' } },
    { name: 'location', type: 'text' },
    {
      name: 'socials',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
