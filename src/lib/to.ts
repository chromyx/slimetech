// Puts the folder the site lives in (e.g. /slimetech on GitHub Pages) in front of an address.
// Empty on a domain of its own. Payload already does this for images and 3D models.
export const to = (address: string) => (process.env.NEXT_PUBLIC_BASE_PATH || '') + address
