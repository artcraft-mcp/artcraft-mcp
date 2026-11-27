# CADCraft MCP

`@artcraft-mcp/cadcraft` — CADCraft as MCP tools: CAD drawings. Requires the CADCraft app and its CLI.

One of 18 servers in [ArtCraft MCP](https://github.com/artcraft-mcp/artcraft-mcp) for the Craft suite of creative apps.

## Requirements

Both are required — the server only proxies to the app's own helper CLI:

1. **The app** — [CADCraft](https://craft.wiki/apps/cadcraft/) for macOS.
2. **The helper CLI** — `cadcraft-cli`, installed following
   [the Craft docs](https://craft.wiki/apps/connect-ai/find-your-app/). It must be on
   `PATH` or in `~/.local/bin`.

The launcher also checks `/usr/local/bin`, `/opt/homebrew/bin` and
`/Applications/CADCraft.app/Contents/MacOS/cadcraft-cli`. Set `ART_CRAFT_CLI`
to point at the binary directly.

## Run

```sh
npx @artcraft-mcp/cadcraft mcp
```

MCP client configuration:

```json
{
  "mcpServers": {
    "@artcraft-mcp/cadcraft": {
      "command": "npx",
      "args": ["-y", "@artcraft-mcp/cadcraft", "mcp"]
    }
  }
}
```

## MCP Registry

`server.json` in this directory publishes the server as `io.github.artcraft-mcp/artcraft-cadcraft`.
See [Publishing](https://github.com/artcraft-mcp/artcraft-mcp#publishing-to-the-mcp-registry) for the release steps.

## License

MIT
