#!/usr/bin/env node
/**
 * Webin Studio x402 Intelligence MCP Gateway — Stdio-to-Streamable-HTTP Bridge
 * Zero dependencies (Node 20+). Proxies local MCP clients (Claude Desktop, Cursor,
 * VS Code, Glama Inspector) to Webin Studio's live Cloudflare Workers MCP server.
 */
import readline from 'node:readline';

const ENDPOINT = process.env.WEBIN_MCP_URL || 'https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/mcp';
const PAYMENT_SIG = process.env.X402_PAYMENT_SIGNATURE || '';

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

async function forward(rawLine) {
  const trimmed = rawLine.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(JSON.stringify({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: invalid JSON' },
    }) + '\n');
    return;
  }

  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json, text/event-stream',
    'User-Agent': 'webin-x402-mcp-stdio/2.2.1',
  };
  if (PAYMENT_SIG) {
    headers['PAYMENT-SIGNATURE'] = PAYMENT_SIG;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify(parsed),
    });
    if (res.status === 202 || parsed.id === undefined) {
      return; // notification — no JSON-RPC response required
    }
    const text = await res.text();
    if (!text.trim()) return;
    // Ensure single-line JSON-RPC output on stdout
    try {
      const obj = JSON.parse(text);
      process.stdout.write(JSON.stringify(obj) + '\n');
    } catch {
      process.stdout.write(JSON.stringify({
        jsonrpc: '2.0',
        id: parsed.id ?? null,
        error: { code: -32603, message: `Upstream returned HTTP ${res.status}` },
      }) + '\n');
    }
  } catch (err) {
    if (parsed.id !== undefined) {
      process.stdout.write(JSON.stringify({
        jsonrpc: '2.0',
        id: parsed.id,
        error: { code: -32603, message: `Bridge fetch failed: ${err?.message || err}` },
      }) + '\n');
    }
  }
}

let queue = Promise.resolve();
rl.on('line', (line) => {
  queue = queue.then(() => forward(line));
});
