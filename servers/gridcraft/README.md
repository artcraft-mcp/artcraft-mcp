# GridCraft MCP

`@artcraft-mcp/gridcraft` — GridCraft as MCP tools: spreadsheets. Requires the GridCraft app and its CLI.

One of 18 servers in [ArtCraft MCP](https://github.com/artcraft-mcp/artcraft-mcp) for the Craft suite of creative apps.

## Requirements

Both are required — the server only proxies to the app's own helper CLI:

1. **The app** — [GridCraft](https://craft.wiki/apps/gridcraft/) for macOS.
2. **The helper CLI** — `gridcraft-cli`, installed following
   [the Craft docs](https://craft.wiki/apps/connect-ai/find-your-app/). It must be on
   `PATH` or in `~/.local/bin`.

The launcher also checks `/usr/local/bin`, `/opt/homebrew/bin` and
`/Applications/GridCraft.app/Contents/MacOS/gridcraft-cli`. Set `ART_CRAFT_CLI`
to point at the binary directly.

## Run

```sh
npx @artcraft-mcp/gridcraft mcp
```

MCP client configuration:

```json
{
  "mcpServers": {
    "@artcraft-mcp/gridcraft": {
      "command": "npx",
      "args": ["-y", "@artcraft-mcp/gridcraft", "mcp"]
    }
  }
}
```

## MCP Registry

`server.json` in this directory publishes the server as `io.github.artcraft-mcp/artcraft-gridcraft`.
See [Publishing](https://github.com/artcraft-mcp/artcraft-mcp#publishing-to-the-mcp-registry) for the release steps.

## License

MIT
