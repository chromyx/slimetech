// Saves the built site as plain files in ./out, for hosting without a server (GitHub Pages).
//   export STATIC_SITE=1 SITE_URL=https://example.com
//   npm run build && npm run export
// No admin and no contact form there: they need a server.
import { spawn } from 'node:child_process'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'

const port = 3199
const folder = process.env.BASE_PATH || ''
const base = `http://localhost:${port}`
const out = path.resolve('out')
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(port)], {
  env: { ...process.env, STATIC_SITE: '1' },
  stdio: ['ignore', 'ignore', 'inherit'],
})

const save = async (file, data) => {
  const target = path.join(out, file)
  if (!target.startsWith(out + path.sep)) throw new Error(`refused: ${file}`)
  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, data)
}

try {
  for (let i = 0; ; i++) {
    if (await fetch(base + (folder || '/')).then((r) => r.ok, () => false)) break
    if (i > 60) throw new Error('the site did not start')
    await new Promise((r) => setTimeout(r, 500))
  }
  await rm(out, { recursive: true, force: true })

  const seen = new Set()
  const queue = ['/', '/projects', '/contact', '/robots.txt', '/sitemap.xml', '/favicon.svg', '/brand/og.png'].map((p) => (folder + p).replace(/\/$/, '') || '/')
  const add = (found, from) => {
    const url = new URL(found.replaceAll('&amp;', '&'), new URL(from, base))
    if (url.origin !== base) return
    if (url.pathname !== folder && !url.pathname.startsWith(folder + '/')) throw new Error(`${from} links to ${url.pathname}, outside ${folder}`)
    if (!seen.has(url.pathname)) queue.push(url.pathname)
  }
  while (queue.length) {
    const at = queue.shift()
    if (seen.has(at)) continue
    seen.add(at)
    const res = await fetch(base + at)
    if (!res.ok) throw new Error(`${at} answered ${res.status}`)
    const type = res.headers.get('content-type') || ''
    const data = Buffer.from(await res.arrayBuffer())
    const file = decodeURIComponent(at.slice(folder.length) || '/')
    await save(type.includes('text/html') ? path.join(file, 'index.html') : file, data)
    if (!/html|css|javascript/.test(type)) continue
    const text = data.toString()
    if (type.includes('html')) {
      for (const [, url] of text.matchAll(/\s(?:href|src)="([^"#]+)"/g)) add(url, at)
      for (const [, set] of text.matchAll(/\ssrcset="([^"]+)"/gi)) for (const part of set.split(', ')) add(part.split(' ')[0], at)
    }
    if (type.includes('css')) for (const [, url] of text.matchAll(/url\(["']?([^"')]+)/g)) if (!url.startsWith('data:')) add(url, at)
    // Files named inside scripts and page data: lazy chunks, 3D models
    for (const [, url] of text.matchAll(/(\/api\/(?:media|models3d)\/file\/[\w.%-]+|\/_next\/static\/[\w./~-]+\.(?:js|css|woff2))/g)) add(folder + url, at)
    for (const [, url] of text.matchAll(/["'](static\/chunks\/[\w./~-]+\.(?:js|css))["']/g)) add(folder + '/_next/' + url, at)
  }

  const missing = await fetch(base + folder + '/this-page-does-not-exist')
  if (missing.status !== 404) throw new Error('the 404 page answered ' + missing.status)
  await save('404.html', Buffer.from(await missing.arrayBuffer()))
  await save('.nojekyll', '')
  console.log(`${seen.size + 1} files saved in out/`)
} catch (error) {
  console.error('export failed:', error.message)
  process.exitCode = 1
} finally {
  server.kill()
}
