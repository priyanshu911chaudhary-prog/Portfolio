import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { strict as assert } from 'node:assert'
import deployment from '../vercel.json' with { type: 'json' }

// HTML parsers normalize line endings before CSP checks the pre-paint theme script.
const html = readFileSync('dist/index.html', 'utf8').replace(/\r\n?/g, '\n')
const headers = deployment.headers.find(rule => rule.source === '/(.*)').headers
const policy = headers.find(header => header.key === 'Content-Security-Policy').value
const scripts = policy.split(';').map(s => s.trim()).find(s => s.startsWith('script-src '))
const allowed = scripts.split(/\s+/).slice(1)
assert(!allowed.includes("'unsafe-inline'") && !allowed.includes("'unsafe-eval'"))
for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
  if (/\bsrc=/.test(attrs)) continue
  const hash = createHash('sha256').update(code).digest('base64')
  assert(allowed.includes("'sha256-" + hash + "'"),
    'Review the inline script and update vercel.json if intentional. CSP hash sha256-' + hash)
}
