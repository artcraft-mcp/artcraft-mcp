# PhotoCraft MCP

`@artcraft-mcp/photocraft` — PhotoCraft as MCP tools: photo editing. Requires the PhotoCraft app and its CLI.

One of 18 servers in [ArtCraft MCP](https://github.com/artcraft-mcp/artcraft-mcp) for the Craft suite of creative apps.

## Requirements

Both are required — the server only proxies to the app's own helper CLI:

1. **The app** — [PhotoCraft](https://craft.wiki/apps/photocraft/) for macOS.
2. **The helper CLI** — `photocraft-cli`, installed following
   [the Craft docs](https://craft.wiki/apps/connect-ai/find-your-app/). It must be on
   `PATH` or in `~/.local/bin`.

The launcher also checks `/usr/local/bin`, `/opt/homebrew/bin` and
`/Applications/PhotoCraft.app/Contents/MacOS/photocraft-cli`. Set `ART_CRAFT_CLI`
to point at the binary directly.

## Run

```sh
npx @artcraft-mcp/photocraft mcp
```

MCP client configuration:

```json
{
  "mcpServers": {
    "@artcraft-mcp/photocraft": {
      "command": "npx",
      "args": ["-y", "@artcraft-mcp/photocraft", "mcp"]
    }
  }
}
```

## MCP Registry

`server.json` in this directory publishes the server as `io.github.artcraft-mcp/artcraft-photocraft`.
See [Publishing](https://github.com/artcraft-mcp/artcraft-mcp#publishing-to-the-mcp-registry) for the release steps.

## License

MIT
