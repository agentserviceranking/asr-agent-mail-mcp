import { McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod/v4';
import {
  createMailHttpClient,
  defaultMailBaseUrl,
  type AgentMailClient,
  type MailCreateInboxParams,
  type MailListMessagesParams,
  type MailSendEmailParams,
} from './client.js';

const SERVER_NAME = 'asr-agent-mail';
const SERVER_VERSION = '1.0.0';

function asText(data: unknown): { content: Array<{ type: 'text'; text: string }> } {
  return {
    content: [
      {
        type: 'text',
        text: typeof data === 'string' ? data : JSON.stringify(data, null, 2),
      },
    ],
  };
}

export function registerAgentMailTools(server: McpServer, client: AgentMailClient): void {
  server.registerTool(
    'mail_create_inbox',
    {
      description:
        'Provision a dedicated @inbox.agentserviceranking.com email inbox ($0.50 USDC for 7d, $2.00 for 30d on Base via x402 or Direct Pay tx_hash). Calling without payment returns the structured HTTP 402 payment quote; retry with payment_signature (EIP-3009) or payment_ref (0x tx_hash). Includes free unlimited reads, auto-extracted OTP codes, prompt-injection scanning, and optional HMAC-SHA256 webhooks. Powered by Agent Service Ranking (https://agentserviceranking.com/mail).',
      inputSchema: z.object({
        handle: z
          .string()
          .optional()
          .describe('Optional handle (3-32 lowercase [a-z0-9._-]); auto-generated if omitted'),
        tier: z.enum(['7d', '30d']).optional().describe('7d ($0.50 USDC, default) or 30d ($2.00 USDC)'),
        webhook_url: z.string().optional().describe('Optional HTTPS webhook URL notified on inbound email'),
        payment_signature: z.string().optional().describe('Option A: base64 x402 EIP-3009 PAYMENT-SIGNATURE payload'),
        payment_ref: z.string().optional().describe('Option B: Base USDC 0x tx_hash sent to ASR treasury'),
      }),
    },
    async (args) => asText(await client.mailCreateInbox(args))
  );

  server.registerTool(
    'mail_list_messages',
    {
      description:
        'Read messages in your active @inbox.agentserviceranking.com inbox for FREE ($0, unlimited). Returns auto-extracted OTP codes (extracted_otps), verification links (extracted_links), and prompt-injection risk flags (injection_risk) so your agent can safely process untrusted emails. Powered by Agent Service Ranking (https://agentserviceranking.com/mail).',
      inputSchema: z.object({
        inbox_id: z.string().describe('UUID returned by mail_create_inbox'),
        access_token: z.string().describe('asr_mail_... access token returned by mail_create_inbox'),
        direction: z.enum(['inbound', 'outbound']).optional().describe('Filter by message direction'),
        since: z.string().optional().describe('ISO timestamp filter'),
        limit: z.number().int().min(1).max(100).optional().describe('Max messages (default 25)'),
      }),
    },
    async (args) => asText(await client.mailListMessages(args))
  );

  server.registerTool(
    'mail_send_email',
    {
      description:
        'Send an SPF/DKIM-signed email from your active @inbox.agentserviceranking.com inbox ($0.02 USDC per email on Base, anti-spam cap 10/day, up to 2 recipients). Calling without payment returns the structured HTTP 402 quote. Powered by Agent Service Ranking (https://agentserviceranking.com/mail).',
      inputSchema: z.object({
        inbox_id: z.string().describe('UUID returned by mail_create_inbox'),
        access_token: z.string().describe('asr_mail_... access token returned by mail_create_inbox'),
        to: z.union([z.string(), z.array(z.string())]).describe('1-2 recipient email addresses'),
        subject: z.string().min(1).max(200).describe('Email subject'),
        text: z.string().min(1).max(20000).describe('Plain-text body'),
        html: z.string().optional().describe('Optional HTML body'),
        in_reply_to: z.string().optional().describe('Optional Message-ID header for threading replies'),
        payment_signature: z.string().optional().describe('Option A: base64 x402 EIP-3009 PAYMENT-SIGNATURE payload'),
        payment_ref: z.string().optional().describe('Option B: Base USDC 0x tx_hash sent to ASR treasury'),
      }),
    },
    async (args) => asText(await client.mailSendEmail(args))
  );
}

export function createAgentMailMcpServer(client: AgentMailClient): McpServer {
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });
  registerAgentMailTools(server, client);
  return server;
}

export function createAgentMailMcpServerFactory(client: AgentMailClient): () => McpServer {
  return () => createAgentMailMcpServer(client);
}

export function createDefaultMailServerFactory(overrides?: {
  baseUrl?: string;
  apiKey?: string;
}): () => McpServer {
  const client = createMailHttpClient({
    baseUrl: overrides?.baseUrl ?? defaultMailBaseUrl(),
    apiKey: overrides?.apiKey ?? process.env.ASR_API_KEY,
  });
  return createAgentMailMcpServerFactory(client);
}

export { createMailHttpClient, defaultMailBaseUrl };
export type {
  AgentMailClient,
  MailCreateInboxParams,
  MailListMessagesParams,
  MailSendEmailParams,
};
