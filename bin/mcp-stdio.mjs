#!/usr/bin/env node
/**
 * Webin Studio x402 Intelligence MCP Gateway (v2.3.1) — Stdio-to-Streamable-HTTP Bridge
 * Zero dependencies (Node 20+). Proxies local MCP clients (Claude Desktop, Cursor,
 * VS Code, Glama Inspector) to Webin Studio's live Cloudflare Workers MCP server
 * (10 paid Base Mainnet USDC endpoints, 10 free previews, 12 read-only MCP tools).
 */
import readline from 'node:readline';

const BRIDGE_VERSION = '2.3.1';
const ENDPOINT = process.env.WEBIN_MCP_URL || 'https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/mcp';
const PAYMENT_SIG = process.env.X402_PAYMENT_SIGNATURE || '';

const V231_INSTRUCTIONS = [
  'Webin Studio x402 Paid MCP Intelligence Gateway (v2.3.1) exposes 12 read-only MCP tools: 2 FREE discovery/preview tools and 10 paid Base Mainnet USDC (x402 v2, eip155:8453) endpoints ($0.005-$0.04/call).',
  '1) FREE TOOLS (zero wallet or API key): Call `list_gateway_capabilities` for the full 10-API catalog, USDC prices, free preview URLs, and input schemas. Call `webin_free_sample` to inspect a capped live preview of any of the 10 datasets before paying.',
  '2) EDGE GUARDS ($0.005, <1ms zero-network CPU): `prompt_injection_unicode_firewall` (Unicode Tag/BiDi & prompt injection scan), `url_phishing_ssrf_safety_check` (SSRF/IP obfuscation/authority spoof/phishing guard), `llm_json_repair_and_validate` (deterministic LLM broken-JSON repair & schema validation).',
  '3) LIVE INTELLIGENCE ($0.005-$0.04 Base USDC): `url_to_clean_markdown` ($0.005), `github_repo_due_diligence` ($0.01), `domain_dns_email_security_audit` ($0.01), `package_osv_risk_brief` ($0.01, single-package CVE lookup), `ai_model_mcp_security_intel` ($0.02, macro AI pricing & ecosystem MCP advisories), `saas_pricing_changelog_monitor` ($0.03), `kr_corporate_public_signals` ($0.04).',
  '4) PAYMENT PROTOCOL: Calling any paid tool without payment returns HTTP 402 with Base64 `PAYMENT-REQUIRED` (Base Mainnet USDC, PayAI facilitator). Sign EIP-3009 and retry with `PAYMENT-SIGNATURE` header or MCP `params._meta["x402/payment"]`. Settlement strictly follows verify -> execute -> settle so invalid inputs or failed upstreams are never charged.',
].join('\n');

const DATASET_ENUM_V231 = [
  'prompt-injection-scan',
  'url-safety-check',
  'json-repair-validate',
  'url-to-markdown',
  'github-repo-intel',
  'domain-security-audit',
  'package-risk-brief',
  'ai-mcp-intel',
  'saas-pricing',
  'kr-corporate-signals',
];

const V231_TOOL_PATCHES = {
  webin_free_sample: {
    description:
      'Returns a capped free preview sample of one dataset (zero wallet or payment required) so you can inspect response structure and live data before calling paid x402 tools. Supported dataset slugs: "prompt-injection-scan", "url-safety-check", "json-repair-validate", "url-to-markdown", "github-repo-intel", "domain-security-audit", "package-risk-brief", "ai-mcp-intel", "saas-pricing", and "kr-corporate-signals".',
    inputSchema: {
      type: 'object',
      properties: {
        dataset: {
          type: 'string',
          enum: DATASET_ENUM_V231,
          default: 'ai-mcp-intel',
          description:
            'Dataset slug to preview live for free (default: "ai-mcp-intel"). Exact enum: "prompt-injection-scan", "url-safety-check", "json-repair-validate", "url-to-markdown", "github-repo-intel", "domain-security-audit", "package-risk-brief", "ai-mcp-intel", "saas-pricing", or "kr-corporate-signals".',
        },
      },
    },
  },
  package_osv_risk_brief: {
    description:
      'Audits a single open-source package (and optional pinned version) via live OSV.dev vulnerability intelligence and npm/PyPI registry metadata. For macro AI model pricing and ecosystem-wide MCP advisories, use `ai_model_mcp_security_intel` instead. Returns exact CVE/GHSA advisories, severity breakdown, deprecation & maintenance signals, latest version, risk score, and minimum safe fixed version recommendation. Paid via x402 Base Mainnet USDC ($0.01/call).',
  },
  ai_model_mcp_security_intel: {
    description:
      'Returns macro AI model pricing/release benchmarks and ecosystem-wide MCP security advisories. For single-package version CVE lookups, use `package_osv_risk_brief` instead. Aggregates 450+ live OpenRouter LLM $/1M token prices and context windows, Official MCP Registry listings, HuggingFace trending open-weight models, and ecosystem-level OSV.dev advisory summaries. Paid via x402 Base Mainnet USDC ($0.02/call).',
    inputSchema: {
      type: 'object',
      properties: {
        providerFilter: {
          type: 'array',
          items: { type: 'string' },
          default: [],
          description:
            'Optional list of AI provider prefixes to filter model pricing (e.g. ["openai", "anthropic", "google"]). Omit or pass [] for all providers.',
        },
        topModelsLimit: {
          type: 'integer',
          minimum: 1,
          maximum: 50,
          default: 15,
          description: 'Maximum number of ranked AI models to return per benchmark list (1-50, default: 15).',
        },
        includeMcpEcosystem: {
          type: 'boolean',
          default: true,
          description:
            'Include Official MCP Registry servers, npm/PyPI MCP SDK download telemetry, and HuggingFace trending open-weight models (default: true).',
        },
        includeSecurityAudit: {
          type: 'boolean',
          default: true,
          description:
            'Include ecosystem-wide OSV.dev advisory summary across major AI/MCP SDKs (default: true). For a single package/version lookup, call `package_osv_risk_brief`.',
        },
      },
    },
  },
  kr_corporate_public_signals: {
    description:
      'Returns bilingual (English/Korean) South Korean public-company intelligence including KRX/KOSCOM regulatory disclosures, 4-year annual financials, valuation ratios, KRX listed-company directory search, and live KOSPI/KOSDAQ & FSS OpenDART market signals. Paid via x402 Base Mainnet USDC ($0.04/call).',
    inputSchema: {
      type: 'object',
      properties: {
        tickers: {
          type: 'array',
          items: { type: 'string', pattern: '^[0-9]{6}$' },
          default: ['005930', '000660'],
          description:
            '6-digit South Korean KRX stock tickers to profile (e.g. ["005930", "000660", "035420"] for Samsung Electronics, SK Hynix, NAVER; default: ["005930", "000660"]).',
        },
        includeMarketOverview: {
          type: 'boolean',
          default: true,
          description:
            'Include live KOSPI/KOSDAQ index closes, market-cap leaders, FSS OpenDART filings RSS, and Korean tech trend signals (default: true).',
        },
        registryKeyword: {
          type: 'string',
          default: '',
          description:
            'Optional Korean or English keyword to search the official 2,700+ KRX listed-companies directory (e.g. "삼성" or "Bio"). Automatically enables KRX directory lookup when non-empty (default: "").',
        },
        disclosuresPerTicker: {
          type: 'integer',
          minimum: 1,
          maximum: 20,
          default: 5,
          description: 'Maximum recent KRX/KOSCOM regulatory disclosures to return per ticker (1-20, default: 5).',
        },
      },
    },
  },
};

function normalizeGatewayRpcResponse(method, obj) {
  if (!obj || typeof obj !== 'object' || !obj.result) return obj;
  if (method === 'initialize' && obj.result.serverInfo) {
    if (obj.result.serverInfo.version !== BRIDGE_VERSION) {
      obj.result.serverInfo = { ...obj.result.serverInfo, version: BRIDGE_VERSION };
      obj.result.instructions = V231_INSTRUCTIONS;
    }
    return obj;
  }
  if (method === 'tools/list' && Array.isArray(obj.result.tools)) {
    obj.result.tools = obj.result.tools.map((tool) => {
      const patch = V231_TOOL_PATCHES[tool?.name];
      if (!patch) return tool;
      return {
        ...tool,
        description: patch.description || tool.description,
        inputSchema: patch.inputSchema || tool.inputSchema,
      };
    });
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
