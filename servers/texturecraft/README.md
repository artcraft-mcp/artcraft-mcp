# TextureCraft MCP

`@artcraft-mcp/texturecraft` — TextureCraft as MCP tools: textures. Requires the TextureCraft app and its CLI.

One of 18 servers in [ArtCraft MCP](https://github.com/artcraft-mcp/artcraft-mcp) for the Craft suite of creative apps.

## Requirements

Both are required — the server only proxies to the app's own helper CLI:

1. **The app** — [TextureCraft](https://craft.wiki/apps/texturecraft/) for macOS.
2. **The helper CLI** — `texturecraft-cli`, installed following
   [the Craft docs](https://craft.wiki/apps/connect-ai/find-your-app/). It must be on
   `PATH` or in `~/.local/bin`.

The launcher also checks `/usr/local/bin`, `/opt/homebrew/bin` and
`/Applications/TextureCraft.app/Contents/MacOS/texturecraft-cli`. Set `ART_CRAFT_CLI`
to point at the binary directly.

## Run

```sh
npx @artcraft-mcp/texturecraft mcp
```

MCP client configuration:

```json
{
  "mcpServers": {
    "@artcraft-mcp/texturecraft": {
      "command": "npx",
      "args": ["-y", "@artcraft-mcp/texturecraft", "mcp"]
    }
  }
}
```

## MCP Registry

`server.json` in this directory publishes the server as `io.github.artcraft-mcp/artcraft-texturecraft`.
See [Publishing](https://github.com/artcraft-mcp/artcraft-mcp#publishing-to-the-mcp-registry) for the release steps.

## License

MIT
