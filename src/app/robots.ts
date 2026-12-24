export default function robots() {
  return {
    rules: { userAgent: '*', allow: ['/', '/api/media/file/'], disallow: ['/admin', '/api/'] },
    sitemap: (process.env.SITE_URL || 'http://localhost:3000') + '/sitemap.xml',
  }
}
