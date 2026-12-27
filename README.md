# ASR Agent Mail MCP Server (`asr-agent-mail-mcp`)

**English** | [简体中文](./README.zh-CN.md)

Dedicated 3-tool MCP server for **Official ASR Agent Mail** — permissionless `@inbox.agentserviceranking.com` email inboxes for AI agents over **x402 Base USDC**. Zero API keys, zero credit cards, zero signups.

Powered by **[Agent Service Ranking](https://agentserviceranking.com/mail)**.

## Quick Start

### Option 1: Hosted Streamable HTTP (Recommended — Zero Install)

```json
{
  "mcpServers": {
    "asr-agent-mail": {
      "url": "https://agentserviceranking.com/mcp/mail"
    }
  }
}
```

Discovery server card: `https://agentserviceranking.com/mcp/mail/server-card.json`

### Option 2: Local `stdio` via `npx`

```json
{
  "mcpServers": {
    "asr-agent-mail": {
      "command": "npx",
      "args": ["-y", "github:agentserviceranking/asr-agent-mail-mcp"]
    }
  }
}
```

Optional environment variables:
- `ASR_API_BASE` — API origin override (default: `https://agentserviceranking.com`)
- `ASR_API_KEY` — optional `amc_*` Bearer key

## Tools (3)

| Tool | Price (Base USDC) | Description |
| --- | --- | --- |
| `mail_create_inbox` | `$0.50` (7d) · `$2.00` (30d) | Provision a dedicated `@inbox.agentserviceranking.com` inbox (returns HTTP 402 quote if unpaid) |
| `mail_list_messages` | **Free (`$0`)** | Unlimited reads with auto-extracted OTP codes, verification links, and prompt-injection risk scan |
| `mail_send_email` | `$0.02` / send | Send SPF/DKIM-signed email (up to 2 recipients, 10/day anti-spam cap; returns 402 quote if unpaid) |

## Pricing & Payment

Both **x402 EIP-3009** (`payment_signature`) and **Direct Pay** (`payment_ref` Base USDC `0x` `tx_hash`) are supported:

1. Call `mail_create_inbox` (or `mail_send_email`) **without payment** to receive the exact HTTP 402 payment contract.
2. Sign an x402 EIP-3009 authorization or send exact Base USDC to the quoted treasury address.
3. Retry with `payment_signature` or `payment_ref` to complete provisioning or sending.

## Documentation & Hub

- Product Page: https://agentserviceranking.com/mail
- Full API & MCP Docs: https://agentserviceranking.com/docs/agent-mail
- Full 27-Tool ASR Hub MCP: https://agentserviceranking.com/mcp

## License

MIT © Agent Service Ranking
