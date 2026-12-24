# Content API

Inside this app, use `src/lib/data.ts` (`getSite`, `getHome`, `getDivisions`, `getProjects`, `getProject(slug)`). Types are in `src/payload-types.ts`.

From anywhere else, use REST. Visitors only get published entries.

| Request | Returns |
|---|---|
| `GET /api/globals/site` | Name, slogan, description, founder initials, contact email, socials |
| `GET /api/globals/home?depth=2` | Hero, ticker, manifesto, stats, contact texts, hero 3D model |
| `GET /api/divisions?sort=order` | `{ docs: [...] }` |
| `GET /api/projects?sort=order&depth=2&limit=50` | `{ docs: [...] }` |
| `GET /api/projects?where[slug][equals]=kartela&depth=2` | One project in `docs[0]` |

A frontend on another address must be listed in `CORS_ORIGINS`.

## Project

- `visibility`: `full`, or `teaser` (no sections, metrics or gallery: design it as classified)
- `status`: `live`, `development`, `prototype`, `hackathon`, `classified`
- `metrics[]`: `{ value, label }` · `sections[]`: `{ heading, body }` · `stack[]`: text
- `disclaimer`: when present it **must** be visible on the project page
- `cover`, `gallery[]`: images. Each has `url`, `alt`, `caption`, `width`, `height` and `sizes.thumb` (480 px), `sizes.card` (960 px), `sizes.large` (1920 px)
- `models[]`: `{ url, title, scale, upAxis, poster }`, GLB files

Any optional field can be empty. A size is missing when the original is smaller than it: fall back to `url`.

## Contact form

`POST /api/contact` with JSON `{ name, email, company?, message, website }`.
`website` is a trap for bots: keep it in the form, hidden from people and screen readers.

| Status | Body |
|---|---|
| 200 | `{ ok: true }` |
| 400, 429, 500 | `{ ok: false, errors: { form } }` |
| 422 | `{ ok: false, errors: { name?, email?, company?, message? } }`, ready to show next to the fields |

Five messages an hour per address. Messages are read in the admin; no email is sent.
