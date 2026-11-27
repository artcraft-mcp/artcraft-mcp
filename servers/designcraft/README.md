# DesignCraft MCP

`@artcraft-mcp/designcraft` — DesignCraft as MCP tools: layout and design. Requires the DesignCraft app and its CLI.

One of 18 servers in [ArtCraft MCP](https://github.com/artcraft-mcp/artcraft-mcp) for the Craft suite of creative apps.

## Requirements

Both are required — the server only proxies to the app's own helper CLI:

1. **The app** — [DesignCraft](https://craft.wiki/apps/designcraft/) for macOS.
2. **The helper CLI** — `designcraft-cli`, installed following
   [the Craft docs](https://craft.wiki/apps/connect-ai/find-your-app/). It must be on
   `PATH` or in `~/.local/bin`.

The launcher also checks `/usr/local/bin`, `/opt/homebrew/bin` and
`/Applications/DesignCraft.app/Contents/MacOS/designcraft-cli`. Set `ART_CRAFT_CLI`
to point at the binary directly.

## Run

```sh
npx @artcraft-mcp/designcraft mcp
```

MCP client configuration:

```json
{
  "mcpServers": {
    "@artcraft-mcp/designcraft": {
      "command": "npx",
      "args": ["-y", "@artcraft-mcp/designcraft", "mcp"]
    }
  }
}
```

## MCP Registry

`server.json` in this directory publishes the server as `io.github.artcraft-mcp/artcraft-designcraft`.
See [Publishing](https://github.com/artcraft-mcp/artcraft-mcp#publishing-to-the-mcp-registry) for the release steps.

## License

MIT
