#!/usr/bin/env node
// Checks that servers/ can be published as-is: metadata consistency, npm and
// registry names agreeing, descriptions within the registry's 100 character
// limit, launchers present. Run: node scripts/validate.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'))
const problems = []
const seen = new Set()

const fail = (where, message) => problems.push(`${where}: ${message}`)

for (const app of catalog.apps) {
  const dir = path.join(root, 'servers', app.app)
  const pkgDir = `servers/${app.app}`
  const expectedBin = `artcraft-${app.app}.js`
  const expectedPkg = `@${catalog.npmScope}/${app.app}`
  const expectedName = `${catalog.namespace}/artcraft-${app.app}`

  for (const file of ['package.json', 'server.json', 'README.md', 'bin/' + expectedBin]) {
    if (!fs.existsSync(path.join(dir, file))) fail(pkgDir, `missing ${file}`)
  }
  if (!fs.existsSync(path.join(dir, 'package.json'))) continue

  const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'))
  const server = JSON.parse(fs.readFileSync(path.join(dir, 'server.json'), 'utf8'))

  if (pkg.name !== expectedPkg) fail(pkgDir, `package name ${pkg.name} should be ${expectedPkg}`)
  if (pkg.mcpName !== expectedName) fail(pkgDir, `mcpName ${pkg.mcpName} should be ${expectedName}`)
  if (server.name !== pkg.mcpName) fail(pkgDir, 'server.json name must equal package.json mcpName')
  if (seen.has(server.name)) fail(pkgDir, `duplicate server name ${server.name}`)
  seen.add(server.name)

  for (const [label, version] of [
    ['catalog.version', catalog.version],
    ['package.json version', pkg.version],
    ['server.json version', server.version],
    ['packages[0].version', server.packages?.[0]?.version],
  ]) {
    if (version !== catalog.version) fail(pkgDir, `${label} ${version} != catalog ${catalog.version}`)
  }

  if (pkg.description.length > 100) fail(pkgDir, `description is ${pkg.description.length} chars, registry limit is 100`)
  if (server.description !== pkg.description) fail(pkgDir, 'server.json description differs from package.json')

  const npmPkg = server.packages?.[0]
  if (npmPkg?.identifier !== pkg.name) fail(pkgDir, 'server.json packages[0].identifier must be the npm package name')
  if (!Array.isArray(npmPkg?.packageArguments) || npmPkg.packageArguments[0]?.value !== 'mcp') {
    fail(pkgDir, 'server.json packages[0].packageArguments must launch the "mcp" subcommand')
  }

  const icon = server.icons?.[0]
  if (!icon?.src?.startsWith('https://')) fail(pkgDir, 'server.json icons[0].src must be an https URL')

  const bin = path.join(dir, 'bin', expectedBin)
  if (fs.existsSync(bin)) {
    if (!(fs.statSync(bin).mode & 0o111)) fail(pkgDir, `bin/${expectedBin} is not executable`)
    if (!fs.readFileSync(bin, 'utf8').startsWith('#!/usr/bin/env node')) fail(pkgDir, 'launcher has no node shebang')
  }
}

if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(catalog.namespace)) {
  fail('catalog.json', `namespace ${catalog.namespace} is not a reverse-DNS namespace`)
}

if (!/^[a-z0-9][a-z0-9-]*$/.test(catalog.npmScope ?? '')) {
  fail('catalog.json', `npmScope ${catalog.npmScope} must be a lowercase npm scope without @`)
}

if (problems.length) {
  console.error(`validate: ${problems.length} problem(s)`)
  for (const p of problems) console.error('  ' + p)
  process.exit(1)
}
console.log(`validate: ${catalog.apps.length} servers OK (@${catalog.npmScope} + ${catalog.namespace}, v${catalog.version})`)
