import type { CollectionConfig } from 'payload'
import { loggedIn } from '../lib/access'

// Written only by POST /api/contact (src/endpoints/contact.ts). Read only in the admin.
export const Messages: CollectionConfig = {
  slug: 'messages',
  admin: { group: 'Inbox', useAsTitle: 'name', defaultColumns: ['name', 'email', 'company', 'createdAt', 'handled'] },
  defaultSort: '-createdAt',
  access: { create: loggedIn, read: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    { name: 'email', type: 'email', required: true },
    { name: 'company', type: 'text', maxLength: 160 },
    { name: 'message', type: 'textarea', required: true, maxLength: 5000 },
    { name: 'handled', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
}
