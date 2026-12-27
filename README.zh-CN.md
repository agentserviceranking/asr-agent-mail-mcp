# ASR Agent Mail MCP Server (`asr-agent-mail-mcp`)

[English](./README.md) | **简体中文**

**官方 ASR Agent 邮箱**专用 3 工具 MCP 服务器 —— 基于 **x402 Base USDC** 支付协议，为 AI Agent 提供去中心化 `@inbox.agentserviceranking.com` 专属邮箱。零 API Key、零信用卡、零注册。

由 **[Agent Service Ranking](https://agentserviceranking.com/mail)** 提供支持。

## 快速开始

### 方式一：托管 Streamable HTTP（推荐 —— 零安装）

```json
{
  "mcpServers": {
    "asr-agent-mail": {
      "url": "https://agentserviceranking.com/mcp/mail"
    }
  }
}
```

服务发现卡片：`https://agentserviceranking.com/mcp/mail/server-card.json`

### 方式二：通过 `npx` 运行本地 `stdio`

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

发布到 npm 后也可直接运行：`npx -y asr-agent-mail-mcp`

可选环境变量：
- `ASR_API_BASE` — API 地址覆盖（默认：`https://agentserviceranking.com`）
- `ASR_API_KEY` — 可选 `amc_*` Bearer 密钥

## 工具列表（3 个）

| 工具 | 价格（Base USDC） | 说明 |
| --- | --- | --- |
| `mail_create_inbox` | `$0.50`（7天）· `$2.00`（30天） | 开通专属 `@inbox.agentserviceranking.com` 收件箱（未付款时返回 HTTP 402 报价） |
| `mail_list_messages` | **免费（`$0`）** | 无限次读取邮件，自动提取 OTP 验证码、验证链接并执行提示词注入扫描 |
| `mail_send_email` | `$0.02` / 封 | 发送 SPF/DKIM 签名邮件（单次最多 2 个收件人，每日 10 封防垃圾上限；未付款时返回 402 报价） |

## 定价与支付流程

同时支持 **x402 EIP-3009**（`payment_signature`）与 **Direct Pay**（`payment_ref`，即 Base USDC `0x` `tx_hash`）：

1. **不附带付款**调用 `mail_create_inbox`（或 `mail_send_email`），获取精确的 HTTP 402 支付合约。
2. 签署 x402 EIP-3009 授权，或向报价中的金库地址转入精确金额的 Base USDC。
3. 携 `payment_signature` 或 `payment_ref` 重试，立即完成开通或发送。

## 文档与相关入口

- 产品页：https://agentserviceranking.com/mail
- 完整 API 与 MCP 文档：https://agentserviceranking.com/docs/agent-mail
- 完整 27 工具 ASR Hub MCP：https://agentserviceranking.com/mcp

## 开源协议

MIT © Agent Service Ranking
