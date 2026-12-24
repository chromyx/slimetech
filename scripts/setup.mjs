// First-time setup: .env with a random secret, database folder, tables, content.
import { randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'

if (!existsSync('.env')) {
  writeFileSync('.env', readFileSync('.env.example', 'utf8').replace(/^PAYLOAD_SECRET=$/m, `PAYLOAD_SECRET=${randomBytes(32).toString('hex')}`))
  console.log('created .env')
}
mkdirSync('data', { recursive: true })
for (const script of ['migrate', 'seed']) {
  const { status } = spawnSync(`npm run ${script}`, { stdio: 'inherit', shell: true })
  if (status) process.exit(status)
}
console.log('\nReady. Run `npm run dev`, then open http://localhost:3000/admin to create your login.')
