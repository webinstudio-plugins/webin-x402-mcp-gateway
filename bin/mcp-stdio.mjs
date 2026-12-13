#!/usr/bin/env node
/**
 * Webin Studio x402 Intelligence MCP Gateway (v2.5.0) — Stdio-to-Streamable-HTTP Bridge
 * Zero dependencies (Node 20+). Proxies local MCP clients (Claude Desktop, Cursor,
 * VS Code, Glama Inspector) to Webin Studio's live Cloudflare Workers MCP server
 * (29 paid Base Mainnet USDC endpoints, 29 free previews, 17 Grade-A read-only MCP tools).
 */
import readline from 'node:readline';

const BRIDGE_VERSION = '2.5.0';
const ENDPOINT = process.env.WEBIN_MCP_URL || 'https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/mcp';
const PAYMENT_SIG = process.env.X402_PAYMENT_SIGNATURE || '';
const BASE_NETWORK = 'eip155:8453';
const BASE_USDC = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';

const V250_INSTRUCTIONS = [
  'Webin Studio x402 Paid MCP Intelligence Gateway (v2.5.0) exposes 17 Grade-A read-only MCP tools (2 FREE + 15 paid) backing 29 paid Base Mainnet USDC (x402 v2, eip155:8453) REST APIs ($0.001-$0.04/call) and 29 free live previews.',
  '1) FREE TOOLS (zero wallet or API key): Call `list_gateway_capabilities` for the full 29-API catalog, USDC prices, free preview URLs, and JSON schemas. Call `webin_free_sample` to preview any of the 29 datasets before paying.',
  '2) REAL-TIME ONCHAIN, MARKET & VERIFICATION ($0.001-$0.005 REST / $0.005 MCP router): `realtime_market_onchain_intel` (mode="token_risk" | "evm_gas" | "funding_pulse" | "crypto_news" | "fx_stablecoin" backing /v1/token-risk-verdict, /v1/evm-wallet-gas-intel, /v1/crypto-funding-pulse, /v1/crypto-news-digest, /v1/fx-stablecoin-rates) and `live_web_verify_and_lookup` (mode="email_verify" | "weather_alerts" | "domain_rdap" | "sec_ofac" backing /v1/email-verify, /v1/weather-alerts, /v1/domain-whois-rdap, /v1/sec-ofac-compliance).',
  '3) EDGE GUARDS ($0.005-$0.01, <1ms zero-network CPU): `prompt_injection_unicode_firewall`, `pii_secret_redactor` (38+ secrets, Luhn cards, SSN/KR-RRN), `sql_and_jwt_security_guard` (mode="sql" | "jwt"), `url_phishing_ssrf_safety_check`, `llm_json_repair_and_validate`, and `mcp_and_regex_security_audit` (mode="mcp_config" | "regex_redos" | "dependencies").',
  '4) LIVE WEB & B2B INTEL ($0.002-$0.04 Base USDC): `url_to_clean_markdown` ($0.002), `domain_dns_email_security_audit` ($0.005), `github_repo_due_diligence` ($0.01), `package_osv_risk_brief` ($0.01), `ai_model_mcp_security_intel` ($0.02), `saas_pricing_changelog_monitor` ($0.03), `kr_corporate_public_signals` ($0.04).',
  '5) PAYMENT PROTOCOL: Calling any paid tool without payment returns HTTP 402 with Base64 `PAYMENT-REQUIRED` (Base Mainnet USDC + Coinbase Bazaar Draft 2020-12 schema). Sign EIP-3009 and retry with `PAYMENT-SIGNATURE` header or MCP `params._meta["x402/payment"]`. Settlement strictly follows verify -> execute -> settle so invalid inputs or failed upstreams are never charged.',
].join('\n');

const DATASET_ENUM_V250 = [
  'token-risk-verdict',
  'email-verify',
  'evm-wallet-gas-intel',
  'crypto-funding-pulse',
  'crypto-news-digest',
  'weather-alerts',
  'fx-stablecoin-rates',
  'domain-whois-rdap',
  'sec-ofac-compliance',
  'prompt-injection-scan',
  'pii-secret-redact',
  'sql-safety-lint',
  'jwt-inspect-audit',
  'url-safety-check',
  'mcp-config-audit',
  'regex-redos-audit',
  'dependency-manifest-audit',
  'json-repair-validate',
  'cron-schedule-explain',
  'markdown-table-to-json',
  'url-to-markdown',
  'robots-llms-audit',
  'http-headers-audit',
  'github-repo-intel',
  'domain-security-audit',
  'package-risk-brief',
  'ai-mcp-intel',
  'saas-pricing',
  'kr-corporate-signals',
];

const V250_TOOL_PATCHES = {
  list_gateway_capabilities: {
    description:
      'Returns a free structured discovery catalog of all 29 paid x402 APIs, Base Mainnet USDC pricing ($0.001-$0.04/call), free preview URLs, edge latency tiers, and JSON input schemas (zero wallet or payment required). Use first to discover endpoints or filter by category or maxPriceUsd.',
  },
  webin_free_sample: {
    description:
      'Returns a capped free preview sample of one dataset across all 29 APIs (zero wallet or payment required) so you can inspect response structure and live data before calling paid x402 tools.',
    inputSchema: {
      type: 'object',
      properties: {
        dataset: {
          type: 'string',
          enum: DATASET_ENUM_V250,
          default: 'token-risk-verdict',
          description:
            'Dataset slug to preview live for free (default: "token-risk-verdict"). Supports all 29 Webin Studio dataset slugs.',
        },
      },
    },
  },
  url_to_clean_markdown: {
    description:
      'Fetch any public HTTP/HTTPS webpage with strict SSRF protection and extract clean, agent-ready Markdown (headings, paragraphs, lists, fenced code blocks, GFM tables — stripping scripts, styles, navs, footers, and ads) plus metadata (title, description, canonical, ogTitle, wordCount, estimatedTokens, jsonLdCount) and top deduplicated links. Paid via x402 Base Mainnet USDC ($0.002/call).',
    _meta: {
      'x402/pricing': { scheme: 'exact', network: BASE_NETWORK, asset: BASE_USDC, priceUsd: 0.002, amountAtomic: '2000' },
    },
  },
  domain_dns_email_security_audit: {
    description:
      'Audit any public domain via Cloudflare DNS-over-HTTPS (A, AAAA, MX, TXT, _dmarc, CAA, DNSSEC) and live HTTPS security headers (HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy). Validates SPF and DMARC enforcement, detects email providers (Google Workspace, Microsoft 365, Proton, Fastmail, etc.), and computes a deterministic 0-100 Email & Web Security Score with prioritized copy-paste remediation actions. Paid via x402 Base Mainnet USDC ($0.005/call).',
    _meta: {
      'x402/pricing': { scheme: 'exact', network: BASE_NETWORK, asset: BASE_USDC, priceUsd: 0.005, amountAtomic: '5000' },
    },
  },
};

const V250_ADDITIONAL_TOOLS = [
  {
    name: 'pii_secret_redactor',
    description:
      'Detects and redacts 38+ API keys/credentials (OpenAI, Anthropic, AWS, GitHub, Stripe, Slack, Google, PEM private keys, JWTs, DB URIs) plus Luhn-validated credit cards, emails, phone numbers, US SSNs, and Korean RRNs (<1ms edge CPU, zero external calls). Returns redactedText, findingCount, masked findings[], and safeForLlm. Paid via x402 Base Mainnet USDC ($0.005/call).',
    annotations: {
      title: 'PII & 38+ API Secret Redactor ($0.005 USDC)',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      properties: {
        text: { type: 'string', maxLength: 204800, description: 'Raw text, transcript, log, or prompt to scan and redact before sending to an LLM (up to 200 KB).' },
        mode: { type: 'string', enum: ['all', 'secrets_only', 'pii_only'], default: 'all', description: 'Redaction scope: "all" (secrets + PII, default), "secrets_only", or "pii_only".' },
        placeholderStyle: { type: 'string', enum: ['typed', 'masked'], default: 'typed', description: 'Replacement style: "typed" (default) or "masked".' },
      },
      required: ['text'],
    },
    _meta: { 'x402/pricing': { scheme: 'exact', network: BASE_NETWORK, asset: BASE_USDC, priceUsd: 0.005, amountAtomic: '5000' } },
  },
  {
    name: 'sql_and_jwt_security_guard',
    description:
      'Deterministic <1ms edge-CPU security guard supporting two modes: mode="sql" audits Text-to-SQL queries for read-only safety (blocking stacked queries, DDL/DML writes, INTO OUTFILE, executable comments & tautologies); mode="jwt" decodes and audits JWTs offline (alg=none, empty signature, exp/nbf/iat clock checks, kid traversal/SQLi, jku/x5u SSRF & sensitive payload leaks). Paid via x402 Base Mainnet USDC ($0.005/call).',
    annotations: {
      title: 'SQL Read-Only Guard & Offline JWT Auditor ($0.005 USDC)',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['sql', 'jwt'], default: 'sql', description: 'Audit mode: "sql" or "jwt".' },
        input: { type: 'string', maxLength: 102400, description: 'Raw SQL query string (mode="sql") or raw JWT string (mode="jwt").' },
        dialect: { type: 'string', enum: ['postgres', 'mysql', 'sqlite', 'ansi'], default: 'postgres', description: 'SQL dialect hint when mode="sql".' },
      },
      required: ['mode', 'input'],
    },
    _meta: { 'x402/pricing': { scheme: 'exact', network: BASE_NETWORK, asset: BASE_USDC, priceUsd: 0.005, amountAtomic: '5000' } },
  },
  {
    name: 'mcp_and_regex_security_audit',
    description:
      'Deterministic <1ms edge-CPU static auditor supporting three modes: mode="mcp_config" audits mcp.json/AGENTS.md/.cursorrules for 38+ hardcoded secrets, Unicode Tag/BiDi backdoors, approval bypasses & monthly LLM token cost; mode="regex_redos" analyzes regex ASTs for exponential/polynomial ReDoS backtracking; mode="dependencies" audits package.json or requirements.txt for unpinned ranges, insecure git+http sources, risky lifecycle hooks, copyleft licenses & typosquatting. Paid via x402 Base Mainnet USDC ($0.01/call).',
    annotations: {
      title: 'MCP Config, Regex ReDoS & Dependency Audit ($0.01 USDC)',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['mcp_config', 'regex_redos', 'dependencies'], default: 'mcp_config', description: 'Audit mode: "mcp_config", "regex_redos", or "dependencies".' },
        content: { type: 'string', maxLength: 204800, description: 'Raw config text, regex pattern, or dependency manifest.' },
        filename: { type: 'string', default: 'mcp.json', description: 'Optional logical filename or regex flags hint.' },
      },
      required: ['mode', 'content'],
    },
    _meta: { 'x402/pricing': { scheme: 'exact', network: BASE_NETWORK, asset: BASE_USDC, priceUsd: 0.01, amountAtomic: '10000' } },
  },
  {
    name: 'realtime_market_onchain_intel',
    description:
      'Unified real-time onchain & crypto market intelligence router supporting 5 live modes: mode="token_risk" (DexScreener + GoPlus Base/EVM/Solana honeypot & risk verdict), mode="evm_gas" (Base/Ethereum/Arbitrum batched JSON-RPC EIP-1559 gas & wallet balances/contract check), mode="funding_pulse" (Hyperliquid + OKX perp funding arb & Fear/Greed), mode="crypto_news" (CoinTelegraph/CoinDesk/Google News RSS + sentiment), and mode="fx_stablecoin" (160+ fiat FX + DefiLlama stablecoin peg health). Paid via x402 Base Mainnet USDC ($0.005/call; direct REST routes priced $0.001-$0.005).',
    annotations: {
      title: 'Real-Time Onchain, Perp Funding, News & FX Intel ($0.005 USDC)',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: 'object',
      properties: {
        mode: {
          type: 'string',
          enum: ['token_risk', 'evm_gas', 'funding_pulse', 'crypto_news', 'fx_stablecoin'],
          default: 'token_risk',
          description: 'Live intelligence mode: "token_risk", "evm_gas", "funding_pulse", "crypto_news", or "fx_stablecoin".',
        },
        query: {
          type: 'string',
          default: '',
          description: 'Primary query: 0x/Solana token address, optional 0x wallet, ticker symbol ("BTC"), news keyword, or 3-letter FX base currency ("USD").',
        },
        chain: {
          type: 'string',
          default: 'base',
          description: 'Optional chain ("base", "ethereum", "arbitrum", "bsc", "solana", "all") or comma-separated FX target symbols.',
        },
      },
      required: ['mode'],
    },
    _meta: { 'x402/pricing': { scheme: 'exact', network: BASE_NETWORK, asset: BASE_USDC, priceUsd: 0.005, amountAtomic: '5000' } },
  },
  {
    name: 'live_web_verify_and_lookup',
    description:
      'Unified live data-enrichment & compliance lookup router supporting 4 modes: mode="email_verify" (RFC 5322 + 320+ disposable blocklist + Cloudflare DoH MX/SPF/DMARC), mode="weather_alerts" (Open-Meteo 7-day forecast + NOAA/NWS severe weather alerts), mode="domain_rdap" (authoritative IANA/TLD RDAP WHOIS, registrar, domain age & DNSSEC), and mode="sec_ofac" (live SEC EDGAR EFTS filings & OFAC SDN compliance screening). Paid via x402 Base Mainnet USDC ($0.005/call; direct REST routes priced $0.002-$0.005).',
    annotations: {
      title: 'Live Email, Weather, Domain RDAP & SEC/OFAC Lookup ($0.005 USDC)',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: 'object',
      properties: {
        mode: {
          type: 'string',
          enum: ['email_verify', 'weather_alerts', 'domain_rdap', 'sec_ofac'],
          default: 'email_verify',
          description: 'Lookup mode: "email_verify", "weather_alerts", "domain_rdap", or "sec_ofac".',
        },
        query: {
          type: 'string',
          description: 'Target value: email address, city name or "lat,lon", domain name, or company/ticker/0x wallet.',
        },
        options: {
          type: 'string',
          default: '',
          description: 'Optional modifier: SEC forms list (e.g. "10-K,8-K") for sec_ofac or forecast days ("1"-"7") for weather_alerts.',
        },
      },
      required: ['mode', 'query'],
    },
    _meta: { 'x402/pricing': { scheme: 'exact', network: BASE_NETWORK, asset: BASE_USDC, priceUsd: 0.005, amountAtomic: '5000' } },
  },
];

function normalizeGatewayRpcResponse(method, obj) {
  if (!obj || typeof obj !== 'object' || !obj.result) return obj;
  if (method === 'initialize' && obj.result.serverInfo) {
    if (obj.result.serverInfo.version !== BRIDGE_VERSION) {
      obj.result.serverInfo = { ...obj.result.serverInfo, version: BRIDGE_VERSION };
      obj.result.instructions = V250_INSTRUCTIONS;
    }
    return obj;
  }
  if (method === 'tools/list' && Array.isArray(obj.result.tools)) {
    const existingNames = new Set();
    obj.result.tools = obj.result.tools.map((tool) => {
      if (tool?.name) existingNames.add(tool.name);
      const patch = V250_TOOL_PATCHES[tool?.name];
      if (!patch) return tool;
      return {
        ...tool,
        description: patch.description || tool.description,
        inputSchema: patch.inputSchema || tool.inputSchema,
        _meta: patch._meta || tool._meta,
      };
    });
    for (const extraTool of V250_ADDITIONAL_TOOLS) {
      if (!existingNames.has(extraTool.name)) {
        obj.result.tools.push(extraTool);
      }
    }
    return obj;
  }
  return obj;
}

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
    'User-Agent': `webin-x402-mcp-stdio/${BRIDGE_VERSION}`,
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
      const obj = normalizeGatewayRpcResponse(parsed.method, JSON.parse(text));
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
