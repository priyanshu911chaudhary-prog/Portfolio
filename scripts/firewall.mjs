import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'

// This command stages one rule. Never publish unrelated firewall edits from a build.
const args = [
  'firewall', 'rules', 'add', 'Portfolio traffic per IP',
  '--condition', JSON.stringify({ type: 'path', op: 'pre', value: '/' }),
  '--action', 'rate_limit',
  '--rate-limit-algo', 'fixed_window',
  '--rate-limit-keys', 'ip',
  '--rate-limit-window', '60',
  '--rate-limit-requests', '1200',
  '--rate-limit-action', 'rate_limit',
]

if (process.argv.includes('--dry-run') || process.env.npm_config_dry_run === 'true') {
  console.log(args)
} else {
  const link = new URL('../.vercel/project.json', import.meta.url)
  if (!existsSync(link)) {
    console.error('No linked Vercel project. Run npx vercel@69.11.1 link before staging the rule.')
    process.exit(1)
  }
  const { projectId, orgId } = JSON.parse(readFileSync(link, 'utf8'))
  if (!projectId || !orgId) throw new Error('Link the portfolio with vercel link first.')
  const result = spawnSync(process.execPath, [
    process.env.npm_execpath, 'exec', '--yes', '--package=vercel@69.11.1', '--',
    'vercel', ...args, '--project', projectId, '--scope', orgId,
  ], { stdio: 'inherit' })
  if (result.error) throw result.error
  process.exitCode = result.status ?? 1
}
