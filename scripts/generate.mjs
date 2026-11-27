#!/usr/bin/env node
// Regenerates servers/ from catalog.json and scripts/launcher.js.
// Run after changing either one: node scripts/generate.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'))
const launcher = fs.readFileSync(path.join(root, 'scripts', 'launcher.js'), 'utf8')

const slug = (app) => 'artcraft-' + app.app
const pkgName = (app) => '@' + catalog.npmScope + '/' + app.app
const serverName = (app) => catalog.namespace + '/' + slug(app)
const title = (app) => 'ArtCraft · ' + app.title
const description = (app) =>
  `${app.title} as MCP tools: ${app.domain}. Requires the ${app.title} app and its CLI.`
const homepage = (app) => `https://craft.wiki/apps/${app.app}/`

const packageJson = (app) => ({
  name: pkgName(app),
  version: catalog.version,
  mcpName: serverName(app),
  description: description(app),
  bin: { [slug(app)]: 'bin/' + slug(app) + '.js' },
  files: ['bin/', 'README.md'],
  os: ['darwin'],
  engines: { node: '>=18' },
  keywords: ['mcp', 'modelcontextprotocol', 'artcraft', app.app, 'craft'],
  homepage: homepage(app),
  repository: {
    type: 'git',
    url: 'git+' + catalog.repo + '.git',
    directory: 'servers/' + app.app,
  },
  license: 'MIT',
})

const serverJson = (app) => ({
  $schema: 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json',
  name: serverName(app),
  title: title(app),
  description: description(app),
  version: catalog.version,
  websiteUrl: homepage(app),
  repository: { url: catalog.repo, source: 'github' },
  icons: [{ src: catalog.icon, mimeType: 'image/svg+xml', sizes: ['any'] }],
  packages: [
    {
      registryType: 'npm',
      identifier: pkgName(app),
      version: catalog.version,
      transport: { type: 'stdio' },
      packageArguments: [{ type: 'positional', value: 'mcp' }],
    },
  ],
})

const readme = (app) => `# ${app.title} MCP

\`${pkgName(app)}\` — ${description(app)}

One of 18 servers in [ArtCraft MCP](${catalog.repo}) for the Craft suite of creative apps.

## Requirements

Both are required — the server only proxies to the app's own helper CLI:

1. **The app** — [${app.title}](${homepage(app)}) for macOS.
2. **The helper CLI** — \`${app.app}-cli\`, installed following
   [the Craft docs](https://craft.wiki/apps/connect-ai/find-your-app/). It must be on
   \`PATH\` or in \`~/.local/bin\`.

The launcher also checks \`/usr/local/bin\`, \`/opt/homebrew/bin\` and
\`/Applications/${app.title}.app/Contents/MacOS/${app.app}-cli\`. Set \`ART_CRAFT_CLI\`
to point at the binary directly.

## Run

\`\`\`sh
npx ${pkgName(app)} mcp
\`\`\`

MCP client configuration:

\`\`\`json
{
  "mcpServers": {
    "${pkgName(app)}": {
      "command": "npx",
      "args": ["-y", "${pkgName(app)}", "mcp"]
    }
  }
}
\`\`\`

## MCP Registry

\`server.json\` in this directory publishes the server as \`${serverName(app)}\`.
See [Publishing](${catalog.repo}#publishing-to-the-mcp-registry) for the release steps.

## License

MIT
`

let count = 0
for (const app of catalog.apps) {
  const dir = path.join(root, 'servers', app.app)
  fs.mkdirSync(path.join(dir, 'bin'), { recursive: true })

  const bin = path.join(dir, 'bin', slug(app) + '.js')
  fs.writeFileSync(
    bin,
    launcher
      .replace('__APP__', app.app)
      .replace('__TITLE__', app.title)
      .replace('__PKG__', pkgName(app))
  )
  fs.chmodSync(bin, 0o755)

  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify(packageJson(app), null, 2) + '\n')
  fs.writeFileSync(path.join(dir, 'server.json'), JSON.stringify(serverJson(app), null, 2) + '\n')
  fs.writeFileSync(path.join(dir, 'README.md'), readme(app))
  count++
}

console.log(`generated ${count} servers under servers/`)
