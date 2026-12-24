// Checks a running site:  npm run dev   (other window)   npm run smoke
// Uses one of the five hourly contact messages and leaves one message named "Smoke test".
const base = process.env.BASE || 'http://localhost:3000'
let failed = 0
const check = (name, ok, extra = '') => { console.log(ok ? 'ok  ' : 'FAIL', name, ok ? '' : extra); if (!ok) failed++ }
const get = async (p) => { const r = await fetch(base + p); return { status: r.status, body: await r.text() } }
const json = async (p) => JSON.parse((await get(p)).body)
const contact = async (body) => { const r = await fetch(base + '/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body }); return { status: r.status, ...(await r.json()) } }

const { docs } = await json('/api/projects?depth=2&limit=50&sort=order')
check('projects are listed', docs.length > 0)
check('only published projects are public', docs.every((p) => p.published))
for (const p of ['/', '/projects', '/contact', ...docs.map((d) => `/projects/${d.slug}`)]) { const r = await get(p); check(`page ${p}`, r.status === 200, r.status) }
check('unknown project gives 404', (await get('/projects/nope')).status === 404)
for (const d of docs) for (const m of [d.cover, ...(d.gallery || []), ...(d.models || [])]) if (m) { const r = await fetch(base + m.url); check(`file ${m.filename}`, r.status === 200, r.status) }
for (const g of ['home', 'site']) check(`global ${g}`, Boolean((await json(`/api/globals/${g}`)).updatedAt))
check('messages are private', (await get('/api/messages')).status === 403)
check('users are private', (await get('/api/users')).status === 403)
const post = async (p) => (await fetch(base + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"name":"x","title":"x"}' })).status
for (const c of ['projects', 'messages', 'media', 'divisions']) check(`visitors cannot create ${c}`, (await post(`/api/${c}`)) === 403)
check('visitors cannot change globals', (await post('/api/globals/site')) === 403)
check('contact refuses bad input', (await contact('{"name":"","email":"x","message":""}')).status === 422)
check('contact refuses non-JSON', (await contact('nope')).status === 400)
check('contact swallows bots', (await contact('{"website":"spam"}')).ok)
const sent = await contact(JSON.stringify({ name: 'Smoke test', email: 'smoke@example.com', message: 'Automatic check, please ignore.' }))
check('contact accepts a message', sent.ok || sent.status === 429, JSON.stringify(sent))
console.log(failed ? `\n${failed} failed` : '\nall good')
process.exit(failed ? 1 : 0)
