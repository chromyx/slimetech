# Slime Tech website

Backend, admin panel and content for the Slime Tech site. **Engineering what's next.**

## How it is published

Every push to `main` builds the site as plain files and publishes them with GitHub Pages (`.github/workflows/pages.yml`).

- To change texts or projects on the public site, edit `src/seed/content.ts` (images and 3D models go in `seed-assets/`) and push.
- The public contact address is `contactEmail` in the same file.
- For a domain, add a file called `CNAME` with the domain on one line.
- GitHub Pages has no server, so the admin panel and the contact form only work when the app itself runs (`npm start` on a server).

## Run it

Needs Node 22.23.4+ (or 24.22.1+). No database server: it uses a SQLite file.

```bash
npm install
npm run setup
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (the first visit asks you to create your login; do this before the site is public)

`npm run setup` makes `.env` with a random secret, creates the tables and adds the first content. Running it again never overwrites your edits.

| Command | What it does |
|---|---|
| `npm run dev` | Site and admin while working |
| `npm run build`, `npm start` | Production version |
| `npm run typecheck` | Type errors |
| `npm run export` | Saves the built site as plain files in `out/` |
| `npm run smoke` | Checks a running site: pages, files, privacy, contact form |
| `npm run migrate:create -- name` | After changing a collection or global (then `npm run migrate` and `npm run generate:types`) |

## Where things are

- `src/collections`, `src/globals`: what the admin can edit
- `src/lib/data.ts`: the functions pages use to get content
- `src/endpoints/contact.ts`: the contact form
- `src/seed`, `seed-assets`: first content, images and 3D models
- `docs/API.md`: the API · `docs/BRAND.md`: the brand · `docs/DESIGN.md`: how the site looks and why
- `data/` and `uploads/`: the live database and files. Not in git: **back these two up on the server.**

Stack: Next.js 16, React 19, Payload CMS 3, SQLite, TypeScript.
