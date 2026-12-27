# Publish Checklist — `asr-agent-mail-mcp`

## 1. Status

| Channel | Status | Target |
| --- | --- | --- |
| Hosted Streamable HTTP | **Live** | `https://agentserviceranking.com/mcp/mail` |
| Discovery Server Card | **Live** | `https://agentserviceranking.com/mcp/mail/server-card.json` |
| GitHub Public Repo | **Live** | `https://github.com/agentserviceranking/asr-agent-mail-mcp` (`npx -y github:agentserviceranking/asr-agent-mail-mcp`) |
| npmjs.org | Ready to publish | `asr-agent-mail-mcp@1.0.0` |
| Official MCP Registry | Ready to publish | `io.github.agentserviceranking/asr-agent-mail` |
| Glama | Ready to submit | `glama.json` already present (`maintainers: ["sethyu1"]`) |
| Smithery / PulseMCP | Ready to submit | Hosted URL `https://agentserviceranking.com/mcp/mail` |

## 2. Publish to npm (`1.0.0`)

```bash
cd packages/mcp-mail
pnpm run build
npm login
npm publish --access public
```

Confirm live:

```bash
npm view asr-agent-mail-mcp version
```

## 3. Publish to Official MCP Registry

Requires `mcp-publisher` and a GitHub PAT for `sethyu1`. `server.json` (`io.github.agentserviceranking/asr-agent-mail`) is already validated for the `2025-12-11` schema.

```bash
cd packages/mcp-mail
mcp-publisher login github -token <YOUR_GITHUB_PAT>
mcp-publisher publish
```

## 4. Directory Submissions

- **Glama:** https://glama.ai/mcp/servers → Add `https://github.com/agentserviceranking/asr-agent-mail-mcp` (and hosted connector `https://agentserviceranking.com/mcp/mail`).
- **Smithery:** https://smithery.ai/new → Point to `https://agentserviceranking.com/mcp/mail` or `agentserviceranking/asr-agent-mail-mcp`.
- **PulseMCP:** https://www.pulsemcp.com/submit → Submit `io.github.agentserviceranking/asr-agent-mail` / `https://agentserviceranking.com/mcp/mail`.
- **`punkpeye/awesome-mcp-servers`:** Add entry under **Communication** pointing to `https://github.com/agentserviceranking/asr-agent-mail-mcp`.
