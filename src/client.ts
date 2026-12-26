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

function buildQuery(params: Record<string, string | number | undefined>): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === '') continue;
    sp.set(k, String(v));
  }
  const q = sp.toString();
  return q ? `?${q}` : '';
}

export function defaultMailBaseUrl(): string {
  return (
    process.env.ASR_API_BASE?.replace(/\/+$/, '') ||
    process.env.API_PUBLIC_URL?.replace(/\/+$/, '') ||
    'https://agentserviceranking.com'
  );
}

export function createMailHttpClient(opts: MailHttpClientOptions = {}): AgentMailClient {
  const base = (opts.baseUrl ?? defaultMailBaseUrl()).replace(/\/+$/, '');
  const fetchFn = opts.fetchImpl ?? fetch;
  const ua = opts.userAgent ?? 'asr-agent-mail-mcp/1.0.0';

  function parseBody(text: string): unknown {
    try {
      return text ? JSON.parse(text) : null;
    } catch {
      return text;
    }
  }

  function formatError(status: number, statusText: string, body: unknown, rawText: string): Error {
    const msg =
      typeof body === 'object' && body && 'message' in body
        ? String((body as { message: unknown }).message)
        : rawText.slice(0, 300);
    return new Error(`ASR Mail API ${status}: ${msg || statusText}`);
  }

  return {
    async mailCreateInbox(params) {
      const headers: Record<string, string> = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': ua,
      };
      if (opts.apiKey) headers.Authorization = `Bearer ${opts.apiKey}`;
      if (params.payment_signature) {
        headers['PAYMENT-SIGNATURE'] = params.payment_signature;
        headers['X-PAYMENT'] = params.payment_signature;
      }
      const res = await fetchFn(`${base}/api/v1/mail/inboxes`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          handle: params.handle,
          tier: params.tier,
          webhook_url: params.webhook_url,
          payment_ref: params.payment_ref,
        }),
      });
      const text = await res.text();
      const body = parseBody(text);
      if (!res.ok && res.status !== 402) {
        throw formatError(res.status, res.statusText, body, text);
      }
      return body;
    },

    async mailListMessages(params) {
      const res = await fetchFn(
        `${base}/api/v1/mail/inboxes/${encodeURIComponent(params.inbox_id)}/messages${buildQuery({
          direction: params.direction,
          since: params.since,
          limit: params.limit,
        })}`,
        {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            'User-Agent': ua,
            Authorization: `Bearer ${params.access_token}`,
          },
        }
      );
      const text = await res.text();
      const body = parseBody(text);
      if (!res.ok) {
        throw formatError(res.status, res.statusText, body, text);
      }
      return body;
    },

    async mailSendEmail(params) {
      const headers: Record<string, string> = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': ua,
        Authorization: `Bearer ${params.access_token}`,
      };
      if (params.payment_signature) {
        headers['PAYMENT-SIGNATURE'] = params.payment_signature;
        headers['X-PAYMENT'] = params.payment_signature;
      }
      const res = await fetchFn(`${base}/api/v1/mail/inboxes/${encodeURIComponent(params.inbox_id)}/send`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          to: params.to,
          subject: params.subject,
          text: params.text,
          html: params.html,
          in_reply_to: params.in_reply_to,
          payment_ref: params.payment_ref,
        }),
      });
      const text = await res.text();
      const body = parseBody(text);
      if (!res.ok && res.status !== 402) {
        throw formatError(res.status, res.statusText, body, text);
      }
      return body;
    },
  };
}
