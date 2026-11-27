# AniCraft MCP

`@artcraft-mcp/anicraft` — AniCraft as MCP tools: keyframe animation. Requires the AniCraft app and its CLI.

One of 18 servers in [ArtCraft MCP](https://github.com/artcraft-mcp/artcraft-mcp) for the Craft suite of creative apps.

## Requirements

Both are required — the server only proxies to the app's own helper CLI:

1. **The app** — [AniCraft](https://craft.wiki/apps/anicraft/) for macOS.
2. **The helper CLI** — `anicraft-cli`, installed following
   [the Craft docs](https://craft.wiki/apps/connect-ai/find-your-app/). It must be on
   `PATH` or in `~/.local/bin`.

The launcher also checks `/usr/local/bin`, `/opt/homebrew/bin` and
`/Applications/AniCraft.app/Contents/MacOS/anicraft-cli`. Set `ART_CRAFT_CLI`
to point at the binary directly.

## Run

```sh
npx @artcraft-mcp/anicraft mcp
```

MCP client configuration:

```json
{
  "mcpServers": {
    "@artcraft-mcp/anicraft": {
      "command": "npx",
      "args": ["-y", "@artcraft-mcp/anicraft", "mcp"]
    }
  }
}
```

## MCP Registry

`server.json` in this directory publishes the server as `io.github.artcraft-mcp/artcraft-anicraft`.
See [Publishing](https://github.com/artcraft-mcp/artcraft-mcp#publishing-to-the-mcp-registry) for the release steps.

## License

MIT
