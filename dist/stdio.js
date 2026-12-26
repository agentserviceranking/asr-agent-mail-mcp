#!/usr/bin/env node
/**
 * Local / npx MCP entry (stdio) for ASR Agent Mail.
 * Thin client — calls the public https://agentserviceranking.com/api/v1/mail/* API only.
 */
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createDefaultMailServerFactory } from './create-server.js';
try {
    serveStdio(createDefaultMailServerFactory());
}
catch (err) {
    console.error('[asr-agent-mail-mcp]', err);
    process.exit(1);
}
//# sourceMappingURL=stdio.js.map