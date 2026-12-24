import type { Access } from 'payload'

export const anyone: Access = () => true
export const loggedIn: Access = ({ req }) => Boolean(req.user)
// Visitors only ever receive published entries; the admin sees everything.
export const publishedOrLoggedIn: Access = ({ req }) => (req.user ? true : { published: { equals: true } })
