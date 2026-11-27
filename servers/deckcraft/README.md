# DeckCraft MCP

`@artcraft-mcp/deckcraft` — DeckCraft as MCP tools: slide decks. Requires the DeckCraft app and its CLI.

One of 18 servers in [ArtCraft MCP](https://github.com/artcraft-mcp/artcraft-mcp) for the Craft suite of creative apps.

## Requirements

Both are required — the server only proxies to the app's own helper CLI:

1. **The app** — [DeckCraft](https://craft.wiki/apps/deckcraft/) for macOS.
2. **The helper CLI** — `deckcraft-cli`, installed following
   [the Craft docs](https://craft.wiki/apps/connect-ai/find-your-app/). It must be on
   `PATH` or in `~/.local/bin`.

The launcher also checks `/usr/local/bin`, `/opt/homebrew/bin` and
`/Applications/DeckCraft.app/Contents/MacOS/deckcraft-cli`. Set `ART_CRAFT_CLI`
to point at the binary directly.

## Run

```sh
npx @artcraft-mcp/deckcraft mcp
```

MCP client configuration:

```json
{
  "mcpServers": {
    "@artcraft-mcp/deckcraft": {
      "command": "npx",
      "args": ["-y", "@artcraft-mcp/deckcraft", "mcp"]
    }
  }
}
```

## MCP Registry

`server.json` in this directory publishes the server as `io.github.artcraft-mcp/artcraft-deckcraft`.
See [Publishing](https://github.com/artcraft-mcp/artcraft-mcp#publishing-to-the-mcp-registry) for the release steps.

## License

MIT
