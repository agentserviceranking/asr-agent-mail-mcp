/** Thin HTTP client for Official ASR Agent Mail (/api/v1/mail/*). */
export interface MailCreateInboxParams {
    handle?: string;
    tier?: '7d' | '30d';
    webhook_url?: string;
    payment_ref?: string;
    payment_signature?: string;
}
export interface MailListMessagesParams {
    inbox_id: string;
    access_token: string;
    direction?: 'inbound' | 'outbound';
    since?: string;
    limit?: number;
}
export interface MailSendEmailParams {
    inbox_id: string;
    access_token: string;
    to: string | string[];
    subject: string;
    text: string;
    html?: string;
    in_reply_to?: string;
    payment_ref?: string;
    payment_signature?: string;
}
export interface AgentMailClient {
    mailCreateInbox(params: MailCreateInboxParams): Promise<unknown>;
    mailListMessages(params: MailListMessagesParams): Promise<unknown>;
    mailSendEmail(params: MailSendEmailParams): Promise<unknown>;
}
export interface MailHttpClientOptions {
    /** e.g. https://agentserviceranking.com — no trailing slash */
    baseUrl?: string;
    /** Optional Bearer amc_* key */
    apiKey?: string;
    userAgent?: string;
    fetchImpl?: typeof fetch;
}
export declare function defaultMailBaseUrl(): string;
export declare function createMailHttpClient(opts?: MailHttpClientOptions): AgentMailClient;
//# sourceMappingURL=client.d.ts.map