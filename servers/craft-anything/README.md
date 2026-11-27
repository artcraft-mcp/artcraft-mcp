# Craft Anything MCP

`@artcraft-mcp/craft-anything` — Craft Anything as MCP tools: general-purpose art. Requires the Craft Anything app and its CLI.

One of 18 servers in [ArtCraft MCP](https://github.com/artcraft-mcp/artcraft-mcp) for the Craft suite of creative apps.

## Requirements

Both are required — the server only proxies to the app's own helper CLI:

1. **The app** — [Craft Anything](https://craft.wiki/apps/craft-anything/) for macOS.
2. **The helper CLI** — `craft-anything-cli`, installed following
   [the Craft docs](https://craft.wiki/apps/connect-ai/find-your-app/). It must be on
   `PATH` or in `~/.local/bin`.

The launcher also checks `/usr/local/bin`, `/opt/homebrew/bin` and
`/Applications/Craft Anything.app/Contents/MacOS/craft-anything-cli`. Set `ART_CRAFT_CLI`
to point at the binary directly.

## Run

```sh
npx @artcraft-mcp/craft-anything mcp
```

MCP client configuration:

```json
{
  "mcpServers": {
    "@artcraft-mcp/craft-anything": {
      "command": "npx",
      "args": ["-y", "@artcraft-mcp/craft-anything", "mcp"]
    }
  }
}
```

## MCP Registry

`server.json` in this directory publishes the server as `io.github.artcraft-mcp/artcraft-craft-anything`.
See [Publishing](https://github.com/artcraft-mcp/artcraft-mcp#publishing-to-the-mcp-registry) for the release steps.

## License

MIT
