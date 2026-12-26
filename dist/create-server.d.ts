import { McpServer } from '@modelcontextprotocol/server';
import { createMailHttpClient, defaultMailBaseUrl, type AgentMailClient, type MailCreateInboxParams, type MailListMessagesParams, type MailSendEmailParams } from './client.js';
export declare function registerAgentMailTools(server: McpServer, client: AgentMailClient): void;
export declare function createAgentMailMcpServer(client: AgentMailClient): McpServer;
export declare function createAgentMailMcpServerFactory(client: AgentMailClient): () => McpServer;
export declare function createDefaultMailServerFactory(overrides?: {
    baseUrl?: string;
    apiKey?: string;
}): () => McpServer;
export { createMailHttpClient, defaultMailBaseUrl };
export type { AgentMailClient, MailCreateInboxParams, MailListMessagesParams, MailSendEmailParams, };
//# sourceMappingURL=create-server.d.ts.map