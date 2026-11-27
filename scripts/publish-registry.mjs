#!/usr/bin/env node
// Publishes every servers/<app>/server.json to the MCP Registry with the
// official mcp-publisher CLI. Authenticate first: mcp-publisher login github
//   node scripts/publish-registry.mjs --dry-run   validate only
//   node scripts/publish-registry.mjs             validate and publish
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dryRun = process.argv.includes('--dry-run')
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'))

function publisher(args, cwd) {
  const run = spawnSync('mcp-publisher', args, { cwd, stdio: 'inherit' })
  if (run.error) {
    console.error('mcp-publisher not found. Install it first: brew install mcp-publisher')
    process.exit(1)
  }
  if (run.status !== 0) {
    console.error(`mcp-publisher ${args.join(' ')} failed in ${path.relative(root, cwd)}`)
    process.exit(run.status ?? 1)
  }
}

for (const app of catalog.apps) {
  const dir = path.join(root, 'servers', app.app)
  const name = `${catalog.namespace}/artcraft-${app.app}`
  console.log(`== ${name}`)
  publisher(['validate'], dir)
  if (dryRun) {
    console.log('   validated (dry run, not published)')
    continue
  }
  publisher(['publish'], dir)
}

console.log(dryRun ? 'dry run complete' : `published ${catalog.apps.length} servers`)
