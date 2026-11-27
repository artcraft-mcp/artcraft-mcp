# ArtCraft MCP

MCP servers for the [Craft](https://craft.wiki) suite of creative apps. One npm
package per app under the [`@artcraft-mcp`](https://www.npmjs.com/org/artcraft-mcp)
scope, one MCP Registry entry per app: `@artcraft-mcp/wordcraft`,
`@artcraft-mcp/lightcraft`, and 16 more.

Each server is a thin stdio proxy to the app's own helper CLI. Nothing is
reimplemented here — the tools, the file formats and the rendering are the app's.

## Servers

| Package | App | What it works on |
| --- | --- | --- |
| `@artcraft-mcp/anicraft` | AniCraft | keyframe animation |
| `@artcraft-mcp/cadcraft` | CADCraft | CAD drawings |
| `@artcraft-mcp/craft-anything` | Craft Anything | general-purpose art |
| `@artcraft-mcp/deckcraft` | DeckCraft | slide decks |
| `@artcraft-mcp/designcraft` | DesignCraft | layout and design |
| `@artcraft-mcp/effectcraft` | EffectCraft | visual effects |
| `@artcraft-mcp/figcraft` | FigCraft | Figma-style design |
| `@artcraft-mcp/filmcraft` | FilmCraft | video editing |
| `@artcraft-mcp/gridcraft` | GridCraft | spreadsheets |
| `@artcraft-mcp/lightcraft` | LightCraft | photo libraries |
| `@artcraft-mcp/materialcraft` | MaterialCraft | PBR materials |
| `@artcraft-mcp/pdfcraft` | PdfCraft | PDF documents |
| `@artcraft-mcp/photocraft` | PhotoCraft | photo editing |
| `@artcraft-mcp/solidcraft` | SolidCraft | 3D solids |
| `@artcraft-mcp/soundcraft` | SoundCraft | audio |
| `@artcraft-mcp/texturecraft` | TextureCraft | textures |
| `@artcraft-mcp/vectorcraft` | VectorCraft | vector graphics |
| `@artcraft-mcp/wordcraft` | WordCraft | documents |

## Requirements

macOS, Node.js 18 or newer, and — for the app you want to use — **both** of these:

1. **The app.** Install it from [craft.wiki](https://craft.wiki).
2. **Its helper CLI.** Install it from the app's page on
   [Find your app](https://craft.wiki/apps/connect-ai/find-your-app/). The binary is
   named `<app>-cli` (for example `lightcraft-cli`).

The launcher looks for the helper in this order and starts it in MCP mode:

1. `$ART_CRAFT_CLI`
2. `~/.local/bin/<app>-cli`
3. `/usr/local/bin/<app>-cli`
4. `/opt/homebrew/bin/<app>-cli`
5. `/Applications/<App>.app/Contents/MacOS/<app>-cli`

If none of them exist the server exits with a message naming the app and the CLI
that are missing.

## Quick start

```sh
npx @artcraft-mcp/lightcraft mcp
```

Client configuration:

```json
{
  "mcpServers": {
    "artcraft-lightcraft": {
      "command": "npx",
      "args": ["-y", "@artcraft-mcp/lightcraft", "mcp"]
    }
  }
}
```

Arguments are passed straight through to the helper CLI, so the flags an app
documents for its MCP mode work here too:

```json
{
  "mcpServers": {
    "artcraft-pdfcraft": {
      "command": "npx",
      "args": ["-y", "@artcraft-mcp/pdfcraft", "mcp", "--root", "/Users/me/Documents/PdfCraft"]
    }
  }
}
```

Several apps scope file access to a folder they are given at startup (PDFs,
materials, textures, photos). See each app's page on craft.wiki for the exact
flags.

## Publishing to the MCP Registry

The registry only stores metadata; the npm package has to be published first.

```sh
node scripts/generate.mjs      # after editing catalog.json
node scripts/validate.mjs      # names, versions, description length, launchers

npm login --registry https://registry.npmjs.org
npm publish --workspaces --access public --registry https://registry.npmjs.org

brew install mcp-publisher
mcp-publisher login github
node scripts/publish-registry.mjs --dry-run
node scripts/publish-registry.mjs
```

The registry step can also run in CI: **Actions → Publish to the MCP Registry → Run
workflow**. It authenticates with GitHub OIDC, which is the only way `mcp-publisher`
proves an organisation role without a personal access token.

Verify:

```sh
curl -s "https://registry.modelcontextprotocol.io/v0.1/servers?search=artcraft" | jq '.servers[].server.name'
```

Two namespaces are involved, and they are independent:

| Where | Name | Needs |
| --- | --- | --- |
| npm | `@artcraft-mcp/<app>` | an npm organisation called `artcraft-mcp`, publishing as a member |
| MCP Registry | `io.github.artcraft-mcp/artcraft-<app>` | a GitHub login; `login github` grants the personal namespace |

They are tied together by `mcpName` in each `package.json`: the registry reads it
from the published npm package to prove the package belongs to this server.

Rules the tooling enforces, all checked by `scripts/validate.mjs`:

- `server.json` `name` equals the package's `mcpName`.
- Every version equals `catalog.json` `version` — the registry rejects a package
  version that does not match the published npm version.
- `description` is at most 100 characters (registry limit).
- The namespace matches the publishing account. GitHub login publishes
  `io.github.<your-username>/...`; a custom domain such as `com.example` needs DNS
  authentication.
- The icon is a public `https://` URL.

## Layout

```
catalog.json               apps, namespaces, scope, icon, version — the single source of truth
assets/artcraft.svg        icon served to the registry
scripts/launcher.js        launcher template
scripts/generate.mjs       catalog.json + launcher.js -> servers/
scripts/validate.mjs       pre-publish checks
scripts/publish-registry.mjs   mcp-publisher over every server.json
servers/<app>/
  package.json             npm package, with mcpName
  server.json              MCP Registry entry
  bin/artcraft-<app>.js    launcher
  README.md
```

`servers/` is generated. Change `catalog.json` or `scripts/launcher.js` and run
`npm run generate`; do not edit `servers/` by hand.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| `... CLI not found` on start | The app or its helper CLI is not installed, or the helper is not on `PATH`. Install both, or set `ART_CRAFT_CLI` to the binary. |
| The client connects, then the server exits | Run the same command in a terminal (`npx @artcraft-mcp/<app> mcp`) to see the helper's own error. |
| `EBADPLATFORM` on install | These packages are macOS-only (`"os": ["darwin"]`). |

## Trademarks

ArtCraft, the ArtCraft mark, and the Craft app names are trademarks of their
owners. This project is unofficial: it ships launchers, not the apps.

## License

MIT
