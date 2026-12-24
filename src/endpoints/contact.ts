import type { Endpoint } from 'payload'

const LIMIT = 5
const WINDOW = 60 * 60 * 1000
const seen = new Map<string, number[]>()

// Kept in memory: enough for one server. The proxy appends the real address last.
const allowed = (ip: string) => {
  const now = Date.now()
  for (const [key, times] of seen) if (now - times[times.length - 1] > WINDOW) seen.delete(key)
  const recent = (seen.get(ip) ?? []).filter((t) => now - t < WINDOW)
  if (recent.length >= LIMIT) return false
  seen.set(ip, [...recent, now])
  return true
}

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max + 1) : '')

export const contact: Endpoint = {
  path: '/contact',
  method: 'post',
  handler: async (req) => {
    let body: Record<string, unknown> | null = null
    try {
      body = (await req.json?.()) as Record<string, unknown>
    } catch {
      // handled below
    }
    if (!body || typeof body !== 'object') return Response.json({ ok: false, errors: { form: 'Send JSON.' } }, { status: 400 })

    // Hidden field people never see. Bots fill it in: answer as if it worked, keep nothing.
    if (body.website) return Response.json({ ok: true })

    const name = clean(body.name, 120)
    const email = clean(body.email, 200)
    const company = clean(body.company, 160)
    const message = clean(body.message, 5000)
    const errors: Record<string, string> = {}
    if (!name || name.length > 120) errors.name = 'Enter your name (up to 120 characters).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) errors.email = 'Enter a valid email address.'
    if (company.length > 160) errors.company = 'Use up to 160 characters.'
    if (message.length < 10 || message.length > 5000) errors.message = 'Write between 10 and 5,000 characters.'
    if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 })

    const ip = req.headers.get('x-forwarded-for')?.split(',').pop()?.trim() || 'local'
    if (!allowed(ip)) return Response.json({ ok: false, errors: { form: 'Too many messages. Try again in an hour.' } }, { status: 429 })

    try {
      await req.payload.create({ collection: 'messages', data: { name, email, company, message }, req })
    } catch (err) {
      req.payload.logger.error({ err }, 'contact form')
      return Response.json({ ok: false, errors: { form: 'Your message was not saved. Please try again.' } }, { status: 500 })
    }
    return Response.json({ ok: true })
  },
}
