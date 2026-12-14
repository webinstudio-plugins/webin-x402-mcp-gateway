import { monitorSaasTargets } from '../../actors/actor-1-saas-pricing-changelog-monitor/src/extractor.js';
import { collectKoreaCorporateSignals } from '../../actors/actor-2-kr-corporate-public-signals/src/extractor.js';
import { collectAiModelMcpSecurityIntel } from '../../actors/actor-3-ai-model-mcp-security-intel/src/extractor.js';
import {
  analyzeGithubRepoDueDiligence,
  auditDomainDnsEmailSecurity,
  checkUrlPhishingSsrfSafety,
  convertUrlToCleanMarkdown,
  generatePackageOsvRiskBrief,
  repairAndValidateLlmJson,
  scanPromptInjectionUnicode,
} from './utilities.js';
import {
  auditDependencyManifest,
  auditHttpSecurityHeaders,
  auditJwtToken,
  auditMcpConfig,
  auditRegexRedos,
  auditRobotsAndLlms,
  explainCronSchedule,
  extractMarkdownTablesToJson,
  lintSqlSafety,
  redactPiiAndSecrets,
} from './analyzers_v24.js';
import {
  analyzeTokenRiskVerdict,
  getCryptoFundingPulse,
  getCryptoNewsDigest,
  getEvmWalletGasIntel,
  getFxStablecoinRates,
  getWeatherAlerts,
  lookupDomainWhoisRdap,
  screenSecOfacCompliance,
  verifyEmailDeliverability,
} from './realtime_v25.js';
import {
  analyzeIpAsnThreatIntel,
  decodeEvmTxReceipt,
  extractWebBatch,
  getDefiYieldTvl,
  getGithubReleasePulse,
  getPredictionMarketOdds,
  getSolanaWalletIntel,
  lookupOsvVulnerabilities,
  resolveEnsBasename,
  searchTechResearch,
} from './intel_v26.js';
import {
  PREVIEW_CACHE_TTL_SECONDS,
  PREVIEW_DATASET_MAP,
  executeFreePreview,
  normalizePreviewDataset,
} from './preview.js';
import {
  MCP_COMPOSITE_TOOL_PRICING,
  TOOL_PRICING,
  buildPaymentRequiredResponse,
  getToolPricing,
  getX402Config,
  verifyX402Payment,
} from './x402.js';

export const GATEWAY_VERSION = '2.7.0';
export const MCP_PROTOCOL_VERSION = '2025-11-25';
export const FREE_PREVIEW_MCP_TOOL = 'webin_free_sample';
export const CATALOG_CAPABILITIES_MCP_TOOL = 'list_gateway_capabilities';

export const MCP_SERVER_INSTRUCTIONS = [
  'Webin Studio x402 Paid MCP Intelligence Gateway (v2.7.0) exposes 19 Grade-A read-only MCP tools (2 FREE + 17 paid) backing 39 paid Base Mainnet USDC (x402 v2, eip155:8453) REST APIs ($0.001-$0.04/call) and 39 free live previews.',
  '1) FREE TOOLS (zero wallet or API key): Call `list_gateway_capabilities` for the full 39-API catalog, USDC prices, free preview URLs, and JSON schemas. Call `webin_free_sample` to preview any of the 39 datasets before paying.',
  '2) DEFI, PREDICTION MARKETS, MULTI-CHAIN & WEB RESEARCH ($0.001-$0.005 REST / $0.005 MCP routers): `webin_defi_prediction_intel` (mode="prediction_odds" | "defi_yield" | "solana_wallet" | "ens_basename" | "evm_tx_decode" backing /v1/prediction-market-odds, /v1/defi-yield-tvl, /v1/solana-wallet-intel, /v1/ens-basename-resolve, /v1/evm-tx-receipt-decode) and `webin_research_osv_infra_intel` (mode="web_batch_extract" | "tech_research" | "osv_vuln" | "ip_asn_intel" | "github_releases" backing /v1/web-batch-extract, /v1/tech-research-search, /v1/osv-vuln-lookup, /v1/ip-asn-threat-intel, /v1/github-release-pulse).',
  '3) REAL-TIME ONCHAIN, MARKET & VERIFICATION ($0.001-$0.005 REST / $0.005 MCP routers): `realtime_market_onchain_intel` (mode="token_risk" | "evm_gas" | "funding_pulse" | "crypto_news" | "fx_stablecoin" backing /v1/token-risk-verdict, /v1/evm-wallet-gas-intel, /v1/crypto-funding-pulse, /v1/crypto-news-digest, /v1/fx-stablecoin-rates) and `live_web_verify_and_lookup` (mode="email_verify" | "weather_alerts" | "domain_rdap" | "sec_ofac" backing /v1/email-verify, /v1/weather-alerts, /v1/domain-whois-rdap, /v1/sec-ofac-compliance).',
  '4) EDGE GUARDS ($0.005-$0.01, <1ms zero-network CPU): `prompt_injection_unicode_firewall`, `pii_secret_redactor` (38+ secrets, Luhn cards, SSN/KR-RRN), `sql_and_jwt_security_guard` (mode="sql" | "jwt"), `url_phishing_ssrf_safety_check`, `llm_json_repair_and_validate`, and `mcp_and_regex_security_audit` (mode="mcp_config" | "regex_redos" | "dependencies").',
  '5) LIVE WEB & B2B INTEL ($0.002-$0.04 Base USDC): `url_to_clean_markdown` ($0.002), `domain_dns_email_security_audit` ($0.005), `github_repo_due_diligence` ($0.01), `package_osv_risk_brief` ($0.01), `ai_model_mcp_security_intel` ($0.02), `saas_pricing_changelog_monitor` ($0.03), `kr_corporate_public_signals` ($0.04).',
  '6) PAYMENT PROTOCOL: Calling any paid tool without payment returns HTTP 402 with Base64 `PAYMENT-REQUIRED` (Base Mainnet USDC + Coinbase Bazaar Draft 2020-12 schema). Sign EIP-3009 and retry with `PAYMENT-SIGNATURE` header or MCP `params._meta["x402/payment"]`. Settlement strictly follows verify -> execute -> settle so invalid inputs or failed upstreams are never charged.',
].join('\n');

const TOOL_CATALOG_META = {
  web_batch_extract: { category: 'agent-utility', edgeOnly: false, latencyTier: 'live-http' },
  prediction_market_odds: { category: 'onchain-market', edgeOnly: false, latencyTier: 'live-api' },
  defi_yield_tvl: { category: 'onchain-market', edgeOnly: false, latencyTier: 'live-api' },
  solana_wallet_intel: { category: 'onchain-market', edgeOnly: false, latencyTier: 'live-rpc' },
  tech_research_search: { category: 'intelligence', edgeOnly: false, latencyTier: 'live-api' },
  osv_vuln_lookup: { category: 'security', edgeOnly: false, latencyTier: 'live-api' },
  ip_asn_threat_intel: { category: 'security', edgeOnly: false, latencyTier: 'live-api' },
  ens_basename_resolve: { category: 'onchain-market', edgeOnly: false, latencyTier: 'live-rpc' },
  evm_tx_receipt_decode: { category: 'onchain-market', edgeOnly: false, latencyTier: 'live-rpc' },
  github_release_pulse: { category: 'intelligence', edgeOnly: false, latencyTier: 'live-api' },
  token_risk_verdict: { category: 'onchain-market', edgeOnly: false, latencyTier: 'live-api' },
  evm_wallet_gas_intel: { category: 'onchain-market', edgeOnly: false, latencyTier: 'live-rpc' },
  crypto_funding_pulse: { category: 'onchain-market', edgeOnly: false, latencyTier: 'live-api' },
  crypto_news_digest: { category: 'onchain-market', edgeOnly: false, latencyTier: 'live-rss' },
  fx_stablecoin_rates: { category: 'onchain-market', edgeOnly: false, latencyTier: 'live-api' },
  email_deliverability_verify: { category: 'data-enrichment', edgeOnly: false, latencyTier: 'live-doh' },
  weather_alerts: { category: 'data-enrichment', edgeOnly: false, latencyTier: 'live-api' },
  domain_whois_rdap: { category: 'data-enrichment', edgeOnly: false, latencyTier: 'live-rdap' },
  sec_ofac_compliance: { category: 'data-enrichment', edgeOnly: false, latencyTier: 'live-api' },
  prompt_injection_unicode_firewall: { category: 'security', edgeOnly: true, latencyTier: '<1ms' },
  pii_secret_redactor: { category: 'security', edgeOnly: true, latencyTier: '<1ms' },
  sql_safety_lint: { category: 'security', edgeOnly: true, latencyTier: '<1ms' },
  jwt_inspect_audit: { category: 'security', edgeOnly: true, latencyTier: '<1ms' },
  url_phishing_ssrf_safety_check: { category: 'security', edgeOnly: true, latencyTier: '<1ms' },
  mcp_config_audit: { category: 'security', edgeOnly: true, latencyTier: '<1ms' },
  regex_redos_audit: { category: 'security', edgeOnly: true, latencyTier: '<1ms' },
  dependency_manifest_audit: { category: 'security', edgeOnly: true, latencyTier: '<1ms' },
  llm_json_repair_and_validate: { category: 'agent-utility', edgeOnly: true, latencyTier: '<1ms' },
  cron_schedule_explain: { category: 'agent-utility', edgeOnly: true, latencyTier: '<1ms' },
  markdown_table_to_json: { category: 'agent-utility', edgeOnly: true, latencyTier: '<1ms' },
  url_to_clean_markdown: { category: 'agent-utility', edgeOnly: false, latencyTier: 'live-http' },
  robots_llms_audit: { category: 'agent-utility', edgeOnly: false, latencyTier: 'live-http' },
  http_headers_audit: { category: 'security', edgeOnly: false, latencyTier: 'live-http' },
  github_repo_due_diligence: { category: 'intelligence', edgeOnly: false, latencyTier: 'live-api' },
  domain_dns_email_security_audit: { category: 'security', edgeOnly: false, latencyTier: 'live-doh' },
  package_osv_risk_brief: { category: 'security', edgeOnly: false, latencyTier: 'live-api' },
  ai_model_mcp_security_intel: { category: 'intelligence', edgeOnly: false, latencyTier: 'live-api' },
  saas_pricing_changelog_monitor: { category: 'intelligence', edgeOnly: false, latencyTier: 'live-http' },
  kr_corporate_public_signals: { category: 'intelligence', edgeOnly: false, latencyTier: 'live-api' },
};

const REST_ONLY_INPUT_SCHEMAS = {
  web_batch_extract: {
    type: 'object',
    properties: {
      urls: { type: 'array', items: { type: 'string', format: 'uri' }, minItems: 1, maxItems: 5, description: '1 to 5 public http(s) URLs to extract in parallel with strict SSRF protection.' },
      includeLinks: { type: 'boolean', default: true },
      maxCharsPerUrl: { type: 'integer', minimum: 200, maximum: 20000, default: 6000 },
    },
    required: ['urls'],
  },
  prediction_market_odds: {
    type: 'object',
    properties: {
      q: { type: 'string', maxLength: 160, description: 'Optional event/topic keyword (e.g. "bitcoin", "fed", "election") to query across Polymarket, Kalshi v2 & Manifold.' },
      limit: { type: 'integer', minimum: 1, maximum: 25, default: 10 },
    },
  },
  defi_yield_tvl: {
    type: 'object',
    properties: {
      chain: { type: 'string', description: 'Optional chain filter (e.g. "Base", "Ethereum", "Arbitrum", "Solana").' },
      protocol: { type: 'string', description: 'Optional DefiLlama project/protocol slug (e.g. "aave", "aerodrome", "morpho").' },
      stablecoinOnly: { type: 'boolean', default: false },
      minTvl: { type: 'number', minimum: 0, default: 1000000 },
      limit: { type: 'integer', minimum: 1, maximum: 30, default: 15 },
    },
  },
  solana_wallet_intel: {
    type: 'object',
    properties: {
      address: { type: 'string', description: 'Base58 Solana Mainnet wallet address (32-44 chars).' },
      limit: { type: 'integer', minimum: 1, maximum: 20, default: 10 },
    },
    required: ['address'],
  },
  tech_research_search: {
    type: 'object',
    properties: {
      q: { type: 'string', maxLength: 200, description: 'Research topic or query across Hacker News Algolia, arXiv & Wikipedia.' },
      limit: { type: 'integer', minimum: 1, maximum: 10, default: 5 },
    },
    required: ['q'],
  },
  osv_vuln_lookup: {
    type: 'object',
    properties: {
      ecosystem: { type: 'string', enum: ['npm', 'PyPI', 'Go', 'crates.io', 'Maven', 'NuGet', 'Packagist', 'RubyGems'], default: 'npm' },
      package: { type: 'string', description: 'Package name (e.g. "axios", "requests", "golang.org/x/net").' },
      version: { type: 'string', description: 'Optional exact package version to test against OSV affected ranges.' },
    },
    required: ['package'],
  },
  ip_asn_threat_intel: {
    type: 'object',
    properties: {
      ip: { type: 'string', description: 'IPv4 or IPv6 address to inspect for ASN, BGP prefix, RIR, geo, bogon & cloud hosting classification.' },
    },
    required: ['ip'],
  },
  ens_basename_resolve: {
    type: 'object',
    properties: {
      name: { type: 'string', description: 'ENS (.eth), Basename (.base.eth), or 0x EVM address for forward/reverse resolution.' },
      address: { type: 'string', description: 'Optional 0x EVM address for reverse ENS + Base L2 Basename lookup.' },
    },
  },
  evm_tx_receipt_decode: {
    type: 'object',
    properties: {
      txHash: { type: 'string', description: '0x-prefixed 64-hex-char EVM transaction hash.' },
      chain: { type: 'string', enum: ['base', 'ethereum', 'arbitrum'], default: 'base' },
    },
    required: ['txHash'],
  },
  github_release_pulse: {
    type: 'object',
    properties: {
      repo: { type: 'string', description: 'GitHub repository slug in "owner/repo" format.' },
      limit: { type: 'integer', minimum: 1, maximum: 20, default: 10 },
    },
    required: ['repo'],
  },
  token_risk_verdict: {
    type: 'object',
    properties: {
      tokenAddress: { type: 'string', description: '0x EVM token contract address, Solana mint address, or token symbol search query.' },
      chain: { type: 'string', enum: ['base', 'ethereum', 'bsc', 'arbitrum', 'optimism', 'polygon', 'solana'], default: 'base' },
    },
    required: ['tokenAddress'],
  },
  email_deliverability_verify: {
    type: 'object',
    properties: {
      email: { type: 'string', maxLength: 320, description: 'Email address to verify for RFC 5322 syntax, disposable domain, MX, SPF & DMARC.' },
    },
    required: ['email'],
  },
  evm_wallet_gas_intel: {
    type: 'object',
    properties: {
      chain: { type: 'string', enum: ['base', 'ethereum', 'arbitrum', 'all'], default: 'base' },
      address: { type: 'string', description: 'Optional 0x EVM address for native balance, USDC balance, nonce & EOA/contract check.' },
    },
  },
  crypto_funding_pulse: {
    type: 'object',
    properties: {
      symbol: { type: 'string', description: 'Optional perp ticker symbol (e.g. "BTC", "ETH", "SOL") for focused cross-venue spread.' },
      limit: { type: 'integer', minimum: 1, maximum: 25, default: 10 },
    },
  },
  crypto_news_digest: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'Optional keyword/ticker filter (enables Google News RSS alongside CoinTelegraph & CoinDesk).' },
      limit: { type: 'integer', minimum: 1, maximum: 30, default: 15 },
      sentiment: { type: 'string', enum: ['all', 'bullish', 'bearish', 'neutral'], default: 'all' },
    },
  },
  weather_alerts: {
    type: 'object',
    properties: {
      city: { type: 'string', description: 'Global city name to geocode via Open-Meteo (e.g. "New York", "Seoul").' },
      lat: { type: 'number', minimum: -90, maximum: 90, description: 'Optional latitude (use with lon instead of city).' },
      lon: { type: 'number', minimum: -180, maximum: 180, description: 'Optional longitude (use with lat instead of city).' },
      days: { type: 'integer', minimum: 1, maximum: 7, default: 7 },
    },
  },
  fx_stablecoin_rates: {
    type: 'object',
    properties: {
      base: { type: 'string', default: 'USD', description: '3-letter ISO 4217 base currency code (e.g. "USD", "EUR", "KRW").' },
      symbols: { type: 'string', description: 'Optional comma-separated target currency codes (e.g. "EUR,KRW,JPY,GBP").' },
      amount: { type: 'number', minimum: 0.0001, default: 1, description: 'Optional conversion amount (default: 1).' },
    },
  },
  domain_whois_rdap: {
    type: 'object',
    properties: {
      domain: { type: 'string', description: 'Public domain name to query via authoritative IANA/TLD RDAP & Cloudflare DoH.' },
    },
    required: ['domain'],
  },
  sec_ofac_compliance: {
    type: 'object',
    properties: {
      query: { type: 'string', maxLength: 200, description: 'Entity name, stock ticker, or 0x wallet address to screen against SEC EDGAR EFTS & OFAC indicators.' },
      forms: { type: 'string', default: '10-K,10-Q,8-K', description: 'Comma-separated SEC form types (default: "10-K,10-Q,8-K").' },
      limit: { type: 'integer', minimum: 1, maximum: 20, default: 10 },
    },
    required: ['query'],
  },
  sql_safety_lint: {
    type: 'object',
    properties: {
      sql: { type: 'string', maxLength: 102400, description: 'SQL query string to validate for read-only safety.' },
      dialect: { type: 'string', enum: ['postgres', 'mysql', 'sqlite', 'ansi'], default: 'postgres' },
    },
    required: ['sql'],
  },
  cron_schedule_explain: {
    type: 'object',
    properties: {
      expression: { type: 'string', maxLength: 256, description: '5-field cron expression or macro (e.g. "*/15 9-17 * * 1-5" or "@daily").' },
      from: { type: 'string', description: 'Optional ISO-8601 UTC start timestamp.' },
      count: { type: 'integer', minimum: 1, maximum: 25, default: 10, description: 'Number of upcoming UTC run timestamps to compute (default: 10).' },
    },
    required: ['expression'],
  },
  jwt_inspect_audit: {
    type: 'object',
    properties: {
      token: { type: 'string', maxLength: 32768, description: 'Raw JWT string (with or without Bearer prefix) to decode & audit offline.' },
    },
    required: ['token'],
  },
  markdown_table_to_json: {
    type: 'object',
    properties: {
      markdown: { type: 'string', maxLength: 204800, description: 'Raw Markdown text containing GFM tables and/or fenced code blocks.' },
      parseTypes: { type: 'boolean', default: true, description: 'Parse numeric, boolean & null cells into typed JSON values (default: true).' },
    },
    required: ['markdown'],
  },
  regex_redos_audit: {
    type: 'object',
    properties: {
      pattern: { type: 'string', maxLength: 4096, description: 'Regex pattern string to analyze statically for catastrophic ReDoS backtracking.' },
      flags: { type: 'string', default: '', description: 'Optional regex flags (e.g. "gi").' },
      flavor: { type: 'string', enum: ['javascript', 'python', 'pcre'], default: 'javascript' },
    },
    required: ['pattern'],
  },
  robots_llms_audit: {
    type: 'object',
    properties: {
      domain: { type: 'string', default: 'cloudflare.com', description: 'Public domain name to audit for robots.txt, llms.txt & sitemap.xml.' },
    },
    required: ['domain'],
  },
  http_headers_audit: {
    type: 'object',
    properties: {
      url: { type: 'string', format: 'uri', default: 'https://cloudflare.com/', description: 'Public HTTPS/HTTP URL to grade for security headers, CORS & server disclosure.' },
    },
    required: ['url'],
  },
  dependency_manifest_audit: {
    type: 'object',
    properties: {
      content: { type: 'string', maxLength: 204800, description: 'Raw package.json or requirements.txt contents to audit statically.' },
      format: { type: 'string', enum: ['auto', 'package.json', 'requirements.txt'], default: 'auto' },
    },
    required: ['content'],
  },
  mcp_config_audit: {
    type: 'object',
    properties: {
      content: { type: 'string', maxLength: 204800, description: 'Raw mcp.json, AGENTS.md, or .cursorrules contents to audit.' },
      filename: { type: 'string', default: 'mcp.json', description: 'Logical filename (e.g. "mcp.json", "AGENTS.md", ".cursorrules").' },
      turnsPerDay: { type: 'integer', minimum: 1, maximum: 5000, default: 50, description: 'Assumed daily LLM turns for monthly token cost estimation.' },
    },
    required: ['content'],
  },
};

export function getMcpToolDefinitions(env = {}) {
  const cfg = getX402Config(env);
  return [
    {
      name: CATALOG_CAPABILITIES_MCP_TOOL,
      description:
        'Returns a free structured discovery catalog of all 39 paid x402 APIs, Base Mainnet USDC pricing ($0.001-$0.04/call), free preview URLs, edge latency tiers, and JSON input schemas (zero wallet or payment required). Use first to discover endpoints or filter by category or maxPriceUsd.',
      annotations: {
        title: 'List Gateway Capabilities, Pricing & Schemas (Free)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
      inputSchema: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            enum: ['all', 'onchain-market', 'data-enrichment', 'security', 'agent-utility', 'intelligence'],
            default: 'all',
            description: 'Optional capability category filter: "all" (default), "onchain-market", "data-enrichment", "security", "agent-utility", or "intelligence".',
          },
          maxPriceUsd: {
            type: 'number',
            minimum: 0,
            description: 'Optional maximum per-call price filter in USD (e.g. 0.005 to list only <= $0.005 tools).',
          },
          includeSchemas: {
            type: 'boolean',
            default: true,
            description: 'Include full JSON inputSchema definitions for each paid API (default: true).',
          },
        },
      },
      _meta: {
        'x402/pricing': {
          free: true,
          scheme: 'free',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: 0,
          amountAtomic: '0',
        },
      },
    },
    {
      name: FREE_PREVIEW_MCP_TOOL,
      description:
        'Returns a capped free preview sample of one dataset across all 39 APIs (zero wallet or payment required) so you can inspect response structure and live data before calling paid x402 tools.',
      annotations: {
        title: 'Webin Studio Free Live Sample Preview',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: true,
      },
      inputSchema: {
        type: 'object',
        properties: {
          dataset: {
            type: 'string',
            enum: [
              'web-batch-extract',
              'prediction-market-odds',
              'defi-yield-tvl',
              'solana-wallet-intel',
              'tech-research-search',
              'osv-vuln-lookup',
              'ip-asn-threat-intel',
              'ens-basename-resolve',
              'evm-tx-receipt-decode',
              'github-release-pulse',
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
            ],
            default: 'token-risk-verdict',
            description:
              'Dataset slug to preview live for free (default: "token-risk-verdict"). Supports all 39 Webin Studio dataset slugs.',
          },
        },
      },
      _meta: {
        'x402/pricing': {
          free: true,
          scheme: 'free',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: 0,
          amountAtomic: '0',
        },
      },
    },
    {
      name: 'prompt_injection_unicode_firewall',
      description:
        'Scans untrusted prompts, AGENTS.md/.cursorrules files, or tool outputs (<1ms pure edge CPU, zero external calls) for invisible Unicode BiDi overrides (Trojan Source), zero-width chars, and Unicode Tag Block smuggling (U+E0000-U+E007F, decoding hidden ASCII payloads), plus prompt injection overrides, shell exfiltration, masked secrets, and sandbox bypass flags. Returns risk_score (0-100), grade, safe_for_llm, decoded hidden_unicode_payloads, findings, and sanitized_text. Paid via x402 Base Mainnet USDC ($0.005/call).',
      annotations: {
        title: 'Prompt Injection & Unicode Tag Firewall ($0.005 USDC)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
      inputSchema: {
        type: 'object',
        properties: {
          text: {
            type: 'string',
            description: 'Untrusted prompt, Markdown/AGENTS.md rule file, or tool output text to inspect (up to 200 KB).',
          },
          filename: {
            type: 'string',
            default: 'AGENTS.md',
            description: 'Optional logical filename for audit context (e.g. "AGENTS.md", ".cursorrules", "CLAUDE.md", "tool-output.txt").',
          },
          strict: {
            type: 'boolean',
            default: true,
            description: 'Enable strict firewall mode (default: true). In strict mode, any finding marks safe_for_llm=false.',
          },
        },
        required: ['text'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.prompt_injection_unicode_firewall.priceUsd,
          amountAtomic: TOOL_PRICING.prompt_injection_unicode_firewall.amountAtomic,
        },
      },
    },
    {
      name: 'url_phishing_ssrf_safety_check',
      description:
        'Inspects an untrusted URL statically (<1ms pure edge CPU, zero outbound network calls) for SSRF targets (private/loopback/link-local/cloud-metadata IPv4 & IPv6), octal/hex/decimal/shorthand IP obfuscation, dangerous schemes (javascript:, data:, file:, gopher:, dict:), userinfo "@" authority spoofing, Punycode/IDN mixed-script Unicode homograph confusables, exposed credential query params, and open redirects. Returns riskScore (0-100), verdict (SAFE|CAUTION|BLOCK), findings[], and normalized canonicalUrl. Paid via x402 Base Mainnet USDC ($0.005/call).',
      annotations: {
        title: 'URL Phishing & SSRF Safety Check ($0.005 USDC)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
      inputSchema: {
        type: 'object',
        properties: {
          url: {
            type: 'string',
            maxLength: 8192,
            description: 'Untrusted URL string to inspect statically for SSRF, IP obfuscation, dangerous schemes, phishing, IDN homographs, exposed credentials, and open redirects (zero network I/O).',
          },
        },
        required: ['url'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.url_phishing_ssrf_safety_check.priceUsd,
          amountAtomic: TOOL_PRICING.url_phishing_ssrf_safety_check.amountAtomic,
        },
      },
    },
    {
      name: 'llm_json_repair_and_validate',
      description:
        'Deterministically extracts, repairs, and validates broken LLM JSON outputs (<1ms pure edge CPU, zero external calls). Strips markdown fences and prose, removes // and /* */ comments without corrupting URLs inside strings, fixes trailing commas, single quotes, unquoted keys, Python True/False/None, balances unclosed braces/brackets, parses cleanly, and checks optional requiredKeys (including dot-paths). Returns repairedJson, parsed, fixesApplied[], missingRequiredKeys[], and valid. Paid via x402 Base Mainnet USDC ($0.005/call).',
      annotations: {
        title: 'LLM JSON Repair & Schema Validator ($0.005 USDC)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
      inputSchema: {
        type: 'object',
        properties: {
          raw: {
            type: 'string',
            maxLength: 204800,
            description: 'Raw or malformed JSON / LLM output text to extract, repair, and parse (up to 200 KB POST / 8 KB GET).',
          },
          requiredKeys: {
            type: 'array',
            items: { type: 'string' },
            default: [],
            description: 'Optional list of required top-level or dot-notation keys (e.g. ["status", "data.items"]) to validate against the parsed object.',
          },
        },
        required: ['raw'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.llm_json_repair_and_validate.priceUsd,
          amountAtomic: TOOL_PRICING.llm_json_repair_and_validate.amountAtomic,
        },
      },
    },
    {
      name: 'url_to_clean_markdown',
      description:
        'Fetch any public HTTP/HTTPS webpage with strict SSRF protection and extract clean, agent-ready Markdown (headings, paragraphs, lists, fenced code blocks, GFM tables — stripping scripts, styles, navs, footers, and ads) plus metadata (title, description, canonical, ogTitle, wordCount, estimatedTokens, jsonLdCount) and top deduplicated links. Paid via x402 Base Mainnet USDC ($0.002/call).',
      annotations: {
        title: 'URL to Clean Agent-Ready Markdown ($0.002 USDC)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: true,
      },
      inputSchema: {
        type: 'object',
        properties: {
          url: {
            type: 'string',
            format: 'uri',
            default: 'https://webinstudio-plugins.github.io/webin-studio-products/',
            description: 'Public http:// or https:// URL to fetch and convert to clean Markdown. Private IPs, localhost, and internal hostnames are strictly blocked.',
          },
          includeLinks: {
            type: 'boolean',
            default: true,
            description: 'Whether to preserve inline Markdown hyperlinks resolved to absolute URLs (default: true).',
          },
          maxChars: {
            type: 'integer',
            default: 12000,
            minimum: 200,
            maximum: 50000,
            description: 'Maximum Markdown character length to return (200 to 50000, default: 12000).',
          },
        },
        required: ['url'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.url_to_clean_markdown.priceUsd,
          amountAtomic: TOOL_PRICING.url_to_clean_markdown.amountAtomic,
        },
      },
    },
    {
      name: 'github_repo_due_diligence',
      description:
        'Perform fast live due diligence on any public GitHub repository with strict owner/repo slug validation (zero SSRF). Fetches repository metadata and latest release to return compact (~1.5 KB) agent-ready JSON including stars, forks, open_issues, language, SPDX license, archived status, pushed_at, latest_release, computed health_signals (active_30d, has_license, issue_to_star_ratio), and actionable security_notes. Paid via x402 Base Mainnet USDC ($0.01/call).',
      annotations: {
        title: 'GitHub Repo Due Diligence & Health Intel ($0.01 USDC)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: true,
      },
      inputSchema: {
        type: 'object',
        properties: {
          repo: {
            type: 'string',
            pattern: '^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$',
            default: 'modelcontextprotocol/servers',
            description: 'Public GitHub repository in strict "owner/repo" format (e.g. "modelcontextprotocol/servers"). URLs and path traversal are strictly rejected.',
          },
        },
        required: ['repo'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.github_repo_due_diligence.priceUsd,
          amountAtomic: TOOL_PRICING.github_repo_due_diligence.amountAtomic,
        },
      },
    },
    {
      name: 'domain_dns_email_security_audit',
      description:
        'Audit any public domain via Cloudflare DNS-over-HTTPS (A, AAAA, MX, TXT, _dmarc, CAA, DNSSEC) and live HTTPS security headers (HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy). Validates SPF and DMARC enforcement, detects email providers (Google Workspace, Microsoft 365, Proton, Fastmail, etc.), and computes a deterministic 0-100 Email & Web Security Score with prioritized copy-paste remediation actions. Paid via x402 Base Mainnet USDC ($0.005/call).',
      annotations: {
        title: 'Domain DNS, Email & Web Security Audit ($0.005 USDC)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: true,
      },
      inputSchema: {
        type: 'object',
        properties: {
          domain: {
            type: 'string',
            default: 'cloudflare.com',
            description: 'Public domain name to audit (e.g. "cloudflare.com", "github.com"). URL prefixes are automatically stripped.',
          },
        },
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.domain_dns_email_security_audit.priceUsd,
          amountAtomic: TOOL_PRICING.domain_dns_email_security_audit.amountAtomic,
        },
      },
    },
    {
      name: 'package_osv_risk_brief',
      description:
        'Audits a single open-source package (and optional pinned version) via live OSV.dev vulnerability intelligence and npm/PyPI registry metadata. For macro AI model pricing and ecosystem-wide MCP advisories, use `ai_model_mcp_security_intel` instead. Returns exact CVE/GHSA advisories, severity breakdown, deprecation & maintenance signals, latest version, risk score, and minimum safe fixed version recommendation. Paid via x402 Base Mainnet USDC ($0.01/call).',
      annotations: {
        title: 'Package OSV Vulnerability & Risk Brief ($0.01 USDC)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: true,
      },
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            default: 'express',
            description: 'Package name to audit (e.g. "lodash", "@modelcontextprotocol/sdk", "requests").',
          },
          ecosystem: {
            type: 'string',
            enum: ['npm', 'PyPI', 'Go', 'crates.io', 'Maven', 'NuGet', 'RubyGems', 'Packagist'],
            default: 'npm',
            description: 'Package ecosystem (default: "npm"). Live registry enrichment supports npm and PyPI; OSV.dev supports all listed ecosystems.',
          },
          version: {
            type: 'string',
            description: 'Optional exact package version to check (e.g. "4.17.20"). Omit to inspect all recorded advisories for the package.',
          },
        },
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.package_osv_risk_brief.priceUsd,
          amountAtomic: TOOL_PRICING.package_osv_risk_brief.amountAtomic,
        },
      },
    },
    {
      name: 'ai_model_mcp_security_intel',
      description:
        'Returns macro AI model pricing/release benchmarks and ecosystem-wide MCP security advisories. For single-package version CVE lookups, use `package_osv_risk_brief` instead. Aggregates 450+ live OpenRouter LLM $/1M token prices and context windows, Official MCP Registry listings, HuggingFace trending open-weight models, and ecosystem-level OSV.dev advisory summaries. Paid via x402 Base Mainnet USDC ($0.02/call).',
      annotations: {
        title: 'AI Model Pricing & MCP/OSV Security Intel ($0.02 USDC)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: true,
      },
      inputSchema: {
        type: 'object',
        properties: {
          providerFilter: {
            type: 'array',
            items: { type: 'string' },
            default: [],
            description: 'Optional list of AI provider prefixes to filter model pricing (e.g. ["openai", "anthropic", "google"]). Omit or pass [] for all providers.',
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
            description: 'Include Official MCP Registry servers, npm/PyPI MCP SDK download telemetry, and HuggingFace trending open-weight models (default: true).',
          },
          includeSecurityAudit: {
            type: 'boolean',
            default: true,
            description: 'Include ecosystem-wide OSV.dev advisory summary across major AI/MCP SDKs (default: true). For a single package/version lookup, call `package_osv_risk_brief`.',
          },
        },
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.ai_model_mcp_security_intel.priceUsd,
          amountAtomic: TOOL_PRICING.ai_model_mcp_security_intel.amountAtomic,
        },
      },
    },
    {
      name: 'saas_pricing_changelog_monitor',
      description:
        'Extract structured SaaS pricing tiers, monthly/annual unit prices, usage metrics, feature matrices, recent changelog entries, and JSON drift diffs from public SaaS URLs. Paid via x402 Base Mainnet USDC ($0.03/call).',
      annotations: {
        title: 'SaaS Pricing & Changelog Drift Monitor ($0.03 USDC)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: true,
      },
      inputSchema: {
        type: 'object',
        properties: {
          targets: {
            type: 'array',
            description: 'Array of { vendor, pricingUrl, changelogUrl? } objects to extract and diff.',
            items: {
              type: 'object',
              properties: {
                vendor: { type: 'string', description: 'Vendor display name (e.g. "Linear", "GitHub").' },
                pricingUrl: { type: 'string', description: 'Public HTTPS URL of the vendor pricing page.' },
                changelogUrl: { type: 'string', description: 'Optional public HTTPS URL of the vendor changelog or release notes.' },
              },
              required: ['pricingUrl'],
            },
          },
          maxChangelogEntries: { type: 'integer', default: 5, description: 'Maximum number of recent changelog items to return per vendor.' },
          previousSnapshots: { type: 'object', default: {}, description: 'Optional map of vendor name to previous snapshot for SHA-256 price/feature drift diffing.' },
        },
        required: ['targets'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.saas_pricing_changelog_monitor.priceUsd,
          amountAtomic: TOOL_PRICING.saas_pricing_changelog_monitor.amountAtomic,
        },
      },
    },
    {
      name: 'kr_corporate_public_signals',
      description:
        'Returns bilingual (English/Korean) South Korean public-company intelligence including KRX/KOSCOM regulatory disclosures, 4-year annual financials, valuation ratios, KRX listed-company directory search, and live KOSPI/KOSDAQ & FSS OpenDART market signals. Paid via x402 Base Mainnet USDC ($0.04/call).',
      annotations: {
        title: 'South Korea KRX/DART Corporate & Market Signals ($0.04 USDC)',
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: true,
      },
      inputSchema: {
        type: 'object',
        properties: {
          tickers: {
            type: 'array',
            items: { type: 'string', pattern: '^[0-9]{6}$' },
            default: ['005930', '000660'],
            description: '6-digit South Korean KRX stock tickers to profile (e.g. ["005930", "000660", "035420"] for Samsung Electronics, SK Hynix, NAVER; default: ["005930", "000660"]).',
          },
          includeMarketOverview: {
            type: 'boolean',
            default: true,
            description: 'Include live KOSPI/KOSDAQ index closes, market-cap leaders, FSS OpenDART filings RSS, and Korean tech trend signals (default: true).',
          },
          registryKeyword: {
            type: 'string',
            default: '',
            description: 'Optional Korean or English keyword to search the official 2,700+ KRX listed-companies directory (e.g. "삼성" or "Bio"). Automatically enables KRX directory lookup when non-empty (default: "").',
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
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.kr_corporate_public_signals.priceUsd,
          amountAtomic: TOOL_PRICING.kr_corporate_public_signals.amountAtomic,
        },
      },
    },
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
          text: {
            type: 'string',
            maxLength: 204800,
            description: 'Raw text, transcript, log, or prompt to scan and redact before sending to an LLM (up to 200 KB).',
          },
          mode: {
            type: 'string',
            enum: ['all', 'secrets_only', 'pii_only'],
            default: 'all',
            description: 'Redaction scope: "all" (secrets + PII, default), "secrets_only", or "pii_only".',
          },
          placeholderStyle: {
            type: 'string',
            enum: ['typed', 'masked'],
            default: 'typed',
            description: 'Replacement style: "typed" (e.g. [REDACTED:OPENAI_API_KEY], default) or "masked" (partial mask).',
          },
        },
        required: ['text'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: TOOL_PRICING.pii_secret_redactor.priceUsd,
          amountAtomic: TOOL_PRICING.pii_secret_redactor.amountAtomic,
        },
      },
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
          mode: {
            type: 'string',
            enum: ['sql', 'jwt'],
            default: 'sql',
            description: 'Audit mode: "sql" for Text-to-SQL read-only guard (/v1/sql-safety-lint) or "jwt" for offline JWT security audit (/v1/jwt-inspect-audit).',
          },
          input: {
            type: 'string',
            maxLength: 102400,
            description: 'Raw SQL query string (when mode="sql") or raw JWT string (when mode="jwt").',
          },
          dialect: {
            type: 'string',
            enum: ['postgres', 'mysql', 'sqlite', 'ansi'],
            default: 'postgres',
            description: 'SQL dialect hint when mode="sql" (default: "postgres"). Ignored when mode="jwt".',
          },
        },
        required: ['mode', 'input'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: MCP_COMPOSITE_TOOL_PRICING.sql_and_jwt_security_guard.priceUsd,
          amountAtomic: MCP_COMPOSITE_TOOL_PRICING.sql_and_jwt_security_guard.amountAtomic,
        },
      },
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
          mode: {
            type: 'string',
            enum: ['mcp_config', 'regex_redos', 'dependencies'],
            default: 'mcp_config',
            description: 'Audit mode: "mcp_config" (/v1/mcp-config-audit), "regex_redos" (/v1/regex-redos-audit), or "dependencies" (/v1/dependency-manifest-audit).',
          },
          content: {
            type: 'string',
            maxLength: 204800,
            description: 'Raw mcp.json/AGENTS.md/.cursorrules text (mcp_config), regex pattern string (regex_redos), or package.json/requirements.txt content (dependencies).',
          },
          filename: {
            type: 'string',
            default: 'mcp.json',
            description: 'Optional logical filename or hint (e.g. "mcp.json", "AGENTS.md", "package.json", "requirements.txt", or regex flags like "gi").',
          },
        },
        required: ['mode', 'content'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: MCP_COMPOSITE_TOOL_PRICING.mcp_and_regex_security_audit.priceUsd,
          amountAtomic: MCP_COMPOSITE_TOOL_PRICING.mcp_and_regex_security_audit.amountAtomic,
        },
      },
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
            description: 'Primary query: 0x/Solana token address (token_risk), optional 0x wallet address (evm_gas), ticker symbol like "BTC" (funding_pulse), news keyword (crypto_news), or 3-letter FX base currency like "USD" (fx_stablecoin).',
          },
          chain: {
            type: 'string',
            default: 'base',
            description: 'Optional network or currency subset: chain ("base", "ethereum", "arbitrum", "bsc", "solana", "all") or comma-separated FX target symbols (e.g. "EUR,KRW,JPY").',
          },
        },
        required: ['mode'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: MCP_COMPOSITE_TOOL_PRICING.realtime_market_onchain_intel.priceUsd,
          amountAtomic: MCP_COMPOSITE_TOOL_PRICING.realtime_market_onchain_intel.amountAtomic,
        },
      },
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
            description: 'Target value: email address (email_verify), city name or "lat,lon" (weather_alerts), domain name (domain_rdap), or company/ticker/0x wallet (sec_ofac).',
          },
          options: {
            type: 'string',
            default: '',
            description: 'Optional modifier: SEC forms list (e.g. "10-K,8-K") for sec_ofac or forecast days ("1"-"7") for weather_alerts.',
          },
        },
        required: ['mode', 'query'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: MCP_COMPOSITE_TOOL_PRICING.live_web_verify_and_lookup.priceUsd,
          amountAtomic: MCP_COMPOSITE_TOOL_PRICING.live_web_verify_and_lookup.amountAtomic,
        },
      },
    },
    {
      name: 'webin_defi_prediction_intel',
      description:
        'Unified live DeFi, Prediction Markets & Multi-Chain Identity/Tx router supporting 5 modes: mode="prediction_odds" (Polymarket + Kalshi v2 + Manifold + Metaculus consensus odds), mode="defi_yield" (DefiLlama risk-filtered yields & protocol TVL), mode="solana_wallet" (Solana Mainnet SOL/USDC/SPL holdings & epoch health), mode="ens_basename" (.eth ENS, .base.eth Basename & Base L2 reverse lookup), and mode="evm_tx_decode" (Base/ETH/Arbitrum tx + receipt + ERC-20 log & 4-byte method decoder). Paid via x402 Base Mainnet USDC ($0.005/call; direct REST routes priced $0.001-$0.005).',
      annotations: {
        title: 'DeFi Yields, Prediction Odds, Solana, ENS/Basename & Tx Decoder ($0.005 USDC)',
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
            enum: ['prediction_odds', 'defi_yield', 'solana_wallet', 'ens_basename', 'evm_tx_decode'],
            default: 'prediction_odds',
            description: 'Live DeFi/onchain mode: "prediction_odds", "defi_yield", "solana_wallet", "ens_basename", or "evm_tx_decode".',
          },
          query: {
            type: 'string',
            default: '',
            description: 'Primary target: prediction query ("bitcoin"), DefiLlama protocol ("aave"), Solana base58 address, ENS/Basename or 0x address, or 0x 64-hex txHash.',
          },
          chain: {
            type: 'string',
            default: 'base',
            description: 'Network filter: "Base"/"Ethereum"/"Arbitrum"/"Solana" for defi_yield, or "base"/"ethereum"/"arbitrum" for evm_tx_decode.',
          },
          options: {
            type: 'string',
            default: '',
            description: 'Optional modifier: "stablecoin" for stablecoinOnly DeFi yields, or numeric limit (e.g. "10").',
          },
        },
        required: ['mode'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: MCP_COMPOSITE_TOOL_PRICING.webin_defi_prediction_intel.priceUsd,
          amountAtomic: MCP_COMPOSITE_TOOL_PRICING.webin_defi_prediction_intel.amountAtomic,
        },
      },
    },
    {
      name: 'webin_research_osv_infra_intel',
      description:
        'Unified live Web Extraction, Research, OSV Vulnerability & Infra router supporting 5 modes: mode="web_batch_extract" (SSRF-safe parallel extraction of 1-5 URLs to Markdown + JSON-LD), mode="tech_research" (Hacker News Algolia + arXiv + Wikipedia meta-search), mode="osv_vuln" (Google OSV CVE/GHSA severity & upgrade recommendation), mode="ip_asn_intel" (IPv4/IPv6 RIPEstat/ipwho.is ASN, RIR, geo, bogon & cloud hosting intel), and mode="github_releases" (GitHub releases REST + zero-rate-limit Atom cadence & breaking-change pulse). Paid via x402 Base Mainnet USDC ($0.005/call; direct REST routes priced $0.002-$0.005).',
      annotations: {
        title: 'Batch Web Extract, Research Meta-Search, OSV, IP/ASN & Releases ($0.005 USDC)',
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
            enum: ['web_batch_extract', 'tech_research', 'osv_vuln', 'ip_asn_intel', 'github_releases'],
            default: 'tech_research',
            description: 'Live web/security/infra mode: "web_batch_extract", "tech_research", "osv_vuln", "ip_asn_intel", or "github_releases".',
          },
          query: {
            type: 'string',
            description: 'Primary target: comma-separated 1-5 URLs (web_batch_extract), topic query (tech_research), package name (osv_vuln), IPv4/IPv6 address (ip_asn_intel), or "owner/repo" (github_releases).',
          },
          ecosystem: {
            type: 'string',
            default: 'npm',
            description: 'Package ecosystem for osv_vuln ("npm", "PyPI", "Go", "crates.io", "Maven").',
          },
          options: {
            type: 'string',
            default: '',
            description: 'Optional modifier: exact version string for osv_vuln (e.g. "1.6.0") or numeric result/char limit.',
          },
        },
        required: ['mode', 'query'],
      },
      _meta: {
        'x402/pricing': {
          scheme: 'exact',
          network: cfg.network,
          asset: cfg.asset,
          priceUsd: MCP_COMPOSITE_TOOL_PRICING.webin_research_osv_infra_intel.priceUsd,
          amountAtomic: MCP_COMPOSITE_TOOL_PRICING.webin_research_osv_infra_intel.amountAtomic,
        },
      },
    },
  ];
}

export function buildGatewayCapabilitiesCatalog({
  env = {},
  publicOrigin = null,
  category = 'all',
  maxPriceUsd = null,
  includeSchemas = true,
} = {}) {
  const cfg = getX402Config(env);
  const origin = String(publicOrigin || cfg.serviceOrigin).replace(/\/+$/, '');
  const allDefs = getMcpToolDefinitions(env);
  const defByName = new Map(allDefs.map((d) => [d.name, d]));
  const catFilter = String(category || 'all').trim().toLowerCase();
  const hasPriceCap = maxPriceUsd !== null && maxPriceUsd !== undefined && Number.isFinite(Number(maxPriceUsd));
  const priceCap = hasPriceCap ? Number(maxPriceUsd) : null;
  const withSchemas = includeSchemas !== false && String(includeSchemas) !== 'false';

  const paidEndpoints = Object.entries(TOOL_PRICING)
    .map(([name, info]) => {
      const meta = TOOL_CATALOG_META[name] || { category: 'intelligence', edgeOnly: false, latencyTier: 'live' };
      const def = defByName.get(name);
      const schema = def?.inputSchema || REST_ONLY_INPUT_SCHEMAS[name] || null;
      const entry = {
        name,
        dataset: info.datasetSlug,
        mcpTool: info.mcpTool !== undefined ? info.mcpTool : name,
        category: meta.category,
        edgeOnly: meta.edgeOnly,
        latencyTier: meta.latencyTier,
        priceUsd: info.priceUsd,
        amountAtomicUsdc: info.amountAtomic,
        restPath: info.restPath,
        restUrl: `${origin}${info.restPath}`,
        methods: ['POST', 'GET'],
        freePreviewPath: info.previewPath,
        freePreviewUrl: `${origin}${info.previewPath}`,
        freePreviewMethods: ['json-repair-validate', 'pii-secret-redact', 'sql-safety-lint', 'cron-schedule-explain', 'jwt-inspect-audit', 'markdown-table-to-json', 'regex-redos-audit', 'dependency-manifest-audit', 'mcp-config-audit'].includes(info.datasetSlug)
          ? ['GET', 'POST']
          : ['GET'],
        description: info.description,
        exampleInput: info.bazaarExampleInput,
      };
      if (withSchemas && schema) {
        entry.inputSchema = schema;
      }
      return entry;
    })
    .filter((ep) => {
      if (catFilter && catFilter !== 'all' && ep.category !== catFilter) return false;
      if (priceCap !== null && ep.priceUsd > priceCap) return false;
      return true;
    });

  return {
    ok: true,
    free: true,
    service: env.SERVICE_NAME || 'Webin Studio x402 Paid MCP Intelligence Gateway',
    version: GATEWAY_VERSION,
    provider: 'Webin Studio (웹인스튜디오, 145-65-00656)',
    gatewayUrl: origin,
    mcpEndpoint: `${origin}/mcp`,
    generatedAt: new Date().toISOString(),
    summary: {
      totalMcpTools: allDefs.length,
      freeMcpTools: 2,
      paidApisTotal: Object.keys(TOOL_PRICING).length,
      paidApisReturned: paidEndpoints.length,
      priceRangeUsd: { min: 0.001, max: 0.04 },
    },
    paymentProtocol: {
      protocol: 'x402-v2',
      scheme: 'exact',
      network: cfg.network,
      asset: cfg.asset,
      symbol: 'USDC',
      payTo: cfg.payTo,
      facilitatorUrl: cfg.facilitatorUrl,
      settlementOrder: 'verify-execute-settle',
    },
    freeTools: [
      {
        name: CATALOG_CAPABILITIES_MCP_TOOL,
        priceUsd: 0,
        description: `Structured catalog of all ${Object.keys(TOOL_PRICING).length} paid APIs, pricing, preview URLs, and input schemas.`,
      },
      {
        name: FREE_PREVIEW_MCP_TOOL,
        priceUsd: 0,
        datasets: Object.keys(PREVIEW_DATASET_MAP),
        description: `Live capped sample previews across all ${Object.keys(PREVIEW_DATASET_MAP).length} datasets with zero payment required.`,
      },
    ],
    paidApis: paidEndpoints,
    discoveryUrls: {
      catalogJson: `${origin}/?format=json`,
      playgroundHtml: `${origin}/`,
      x402CrawlerIndex: `${origin}/.well-known/x402`,
      x402Manifest: `${origin}/.well-known/x402.json`,
      mcpManifest: `${origin}/.well-known/mcp.json`,
      agentCard: `${origin}/.well-known/agent.json`,
      openApiSpec: `${origin}/openapi.json`,
      serverJson: `${origin}/server.json`,
      llmsTxt: `${origin}/llms.txt`,
      health: `${origin}/health`,
    },
  };
}

export async function executeTool(toolName, args = {}, env = {}) {
  switch (toolName) {
    case 'saas_pricing_changelog_monitor': {
      const targets = Array.isArray(args.targets) && args.targets.length > 0
        ? args.targets
        : [{ vendor: 'Linear', pricingUrl: 'https://linear.app/pricing', changelogUrl: 'https://linear.app/changelog' }];
      const items = await monitorSaasTargets({
        targets,
        maxChangelogEntries: args.maxChangelogEntries ?? 5,
        previousSnapshots: args.previousSnapshots || {},
      });
      return {
        tool: toolName,
        provider: 'Webin Studio',
        generatedAt: new Date().toISOString(),
        vendorCount: items.length,
        items,
      };
    }
    case 'kr_corporate_public_signals': {
      const keyword = typeof args.registryKeyword === 'string' ? args.registryKeyword.trim() : '';
      const includeKrxRegistry = args.includeKrxRegistry !== undefined
        ? Boolean(args.includeKrxRegistry)
        : keyword.length > 0;
      const marketFlag = args.includeMarketOverview ?? true;
      return await collectKoreaCorporateSignals({
        tickers: Array.isArray(args.tickers) && args.tickers.length > 0 ? args.tickers : ['005930', '000660'],
        includeMarketOverview: marketFlag,
        marketLeadersLimit: args.marketLeadersLimit ?? 5,
        includeKrxRegistry,
        registryKeyword: keyword,
        registryLimit: args.registryLimit ?? 15,
        includeDartTodayRss: args.includeDartTodayRss ?? marketFlag,
        includeKrTechSignals: args.includeKrTechSignals ?? marketFlag,
        disclosuresPerTicker: args.disclosuresPerTicker ?? 5,
        newsPerTicker: args.newsPerTicker ?? 3,
      });
    }
    case 'ai_model_mcp_security_intel': {
      const includeMcpEcosystem = args.includeMcpEcosystem ?? true;
      return await collectAiModelMcpSecurityIntel({
        includeModelPricing: args.includeModelPricing ?? true,
        providerFilter: args.providerFilter || [],
        minContextLength: args.minContextLength ?? 0,
        maxPromptUsdPer1M: args.maxPromptUsdPer1M ?? null,
        topModelsLimit: args.topModelsLimit ?? 15,
        includeMcpEcosystem,
        mcpServersLimit: args.mcpServersLimit ?? 10,
        includeSecurityAudit: args.includeSecurityAudit ?? true,
        auditPackages: args.auditPackages,
        includeHuggingFaceTrending: args.includeHuggingFaceTrending ?? includeMcpEcosystem,
        huggingFaceLimit: args.huggingFaceLimit ?? 8,
      });
    }
    case 'url_to_clean_markdown': {
      return await convertUrlToCleanMarkdown({
        url: args.url,
        includeLinks: args.includeLinks ?? true,
        maxChars: args.maxChars ?? 12000,
      });
    }
    case 'domain_dns_email_security_audit': {
      return await auditDomainDnsEmailSecurity({
        domain: args.domain,
      });
    }
    case 'package_osv_risk_brief': {
      return await generatePackageOsvRiskBrief({
        name: args.name,
        ecosystem: args.ecosystem ?? 'npm',
        version: args.version ?? null,
      });
    }
    case 'prompt_injection_unicode_firewall': {
      return scanPromptInjectionUnicode({
        text: args.text,
        filename: args.filename ?? 'AGENTS.md',
        strict: args.strict ?? true,
        source: args._source === 'get' ? 'get' : 'post',
      });
    }
    case 'github_repo_due_diligence': {
      return await analyzeGithubRepoDueDiligence({
        repo: args.repo,
        env,
      });
    }
    case 'url_phishing_ssrf_safety_check': {
      return checkUrlPhishingSsrfSafety({
        url: args.url,
      });
    }
    case 'llm_json_repair_and_validate': {
      return repairAndValidateLlmJson({
        raw: args.raw,
        requiredKeys: args.requiredKeys,
        source: args._source === 'get' ? 'get' : 'post',
      });
    }
    case 'pii_secret_redactor': {
      return redactPiiAndSecrets({
        text: args.text,
        mode: args.mode ?? 'all',
        placeholderStyle: args.placeholderStyle ?? 'typed',
        source: args._source === 'get' ? 'get' : 'post',
      });
    }
    case 'sql_safety_lint': {
      return lintSqlSafety({
        sql: args.sql ?? args.input,
        dialect: args.dialect ?? 'postgres',
        source: args._source === 'get' ? 'get' : 'post',
      });
    }
    case 'cron_schedule_explain': {
      return explainCronSchedule({
        expression: args.expression ?? args.cron,
        from: args.from ?? null,
        count: args.count ?? 10,
      });
    }
    case 'jwt_inspect_audit': {
      return auditJwtToken({
        token: args.token ?? args.jwt ?? args.input,
      });
    }
    case 'markdown_table_to_json': {
      return extractMarkdownTablesToJson({
        markdown: args.markdown ?? args.text,
        parseTypes: args.parseTypes ?? true,
        source: args._source === 'get' ? 'get' : 'post',
      });
    }
    case 'regex_redos_audit': {
      return auditRegexRedos({
        pattern: args.pattern ?? args.regex ?? args.content,
        flags: args.flags ?? '',
        flavor: args.flavor ?? 'javascript',
      });
    }
    case 'robots_llms_audit': {
      return await auditRobotsAndLlms({
        domain: args.domain ?? args.url,
      });
    }
    case 'http_headers_audit': {
      return await auditHttpSecurityHeaders({
        url: args.url,
      });
    }
    case 'dependency_manifest_audit': {
      return auditDependencyManifest({
        content: args.content ?? args.manifest,
        format: args.format ?? 'auto',
        source: args._source === 'get' ? 'get' : 'post',
      });
    }
    case 'mcp_config_audit': {
      return auditMcpConfig({
        content: args.content ?? args.text,
        filename: args.filename ?? 'mcp.json',
        turnsPerDay: args.turnsPerDay ?? 50,
        source: args._source === 'get' ? 'get' : 'post',
      });
    }
    case 'sql_and_jwt_security_guard': {
      const m = String(args.mode || 'sql').toLowerCase();
      if (m === 'jwt') {
        return auditJwtToken({ token: args.input ?? args.token ?? args.jwt });
      }
      if (m !== 'sql') {
        const err = new Error(`Invalid mode "${args.mode}". Expected "sql" or "jwt".`);
        err.statusCode = 400;
        err.code = 'INVALID_MODE';
        throw err;
      }
      return lintSqlSafety({
        sql: args.input ?? args.sql,
        dialect: args.dialect ?? 'postgres',
        source: args._source === 'get' ? 'get' : 'post',
      });
    }
    case 'mcp_and_regex_security_audit': {
      const m = String(args.mode || 'mcp_config').toLowerCase();
      if (m === 'regex_redos') {
        const flagsHint = typeof args.filename === 'string' && /^[gimsuydv]+$/i.test(args.filename) ? args.filename : '';
        return auditRegexRedos({
          pattern: args.content ?? args.pattern,
          flags: args.flags ?? flagsHint,
          flavor: args.flavor ?? 'javascript',
        });
      }
      if (m === 'dependencies') {
        const fmt = /requirements\.txt/i.test(String(args.filename || ''))
          ? 'requirements.txt'
          : /package\.json/i.test(String(args.filename || ''))
            ? 'package.json'
            : (args.format ?? 'auto');
        return auditDependencyManifest({
          content: args.content ?? args.manifest,
          format: fmt,
          source: args._source === 'get' ? 'get' : 'post',
        });
      }
      if (m !== 'mcp_config') {
        const err = new Error(`Invalid mode "${args.mode}". Expected "mcp_config", "regex_redos", or "dependencies".`);
        err.statusCode = 400;
        err.code = 'INVALID_MODE';
        throw err;
      }
      return auditMcpConfig({
        content: args.content ?? args.text,
        filename: args.filename ?? 'mcp.json',
        turnsPerDay: args.turnsPerDay ?? 50,
        source: args._source === 'get' ? 'get' : 'post',
      });
    }
    case 'token_risk_verdict': {
      return await analyzeTokenRiskVerdict({
        tokenAddress: args.tokenAddress ?? args.token ?? args.address ?? args.query,
        chain: args.chain ?? 'base',
      });
    }
    case 'email_deliverability_verify': {
      return await verifyEmailDeliverability({
        email: args.email ?? args.query,
      });
    }
    case 'evm_wallet_gas_intel': {
      return await getEvmWalletGasIntel({
        chain: args.chain ?? 'base',
        address: args.address ?? null,
      });
    }
    case 'crypto_funding_pulse': {
      return await getCryptoFundingPulse({
        symbol: args.symbol ?? args.query ?? null,
        limit: args.limit ?? 10,
      });
    }
    case 'crypto_news_digest': {
      return await getCryptoNewsDigest({
        query: args.query ?? args.q ?? '',
        limit: args.limit ?? 15,
        sentiment: args.sentiment ?? 'all',
      });
    }
    case 'weather_alerts': {
      return await getWeatherAlerts({
        city: args.city ?? null,
        lat: args.lat ?? null,
        lon: args.lon ?? null,
        days: args.days ?? 7,
      });
    }
    case 'fx_stablecoin_rates': {
      return await getFxStablecoinRates({
        base: args.base ?? 'USD',
        symbols: args.symbols ?? null,
        amount: args.amount ?? 1,
      });
    }
    case 'domain_whois_rdap': {
      return await lookupDomainWhoisRdap({
        domain: args.domain ?? args.query,
      });
    }
    case 'sec_ofac_compliance': {
      return await screenSecOfacCompliance({
        query: args.query ?? args.q ?? args.entity,
        forms: args.forms ?? '10-K,10-Q,8-K',
        limit: args.limit ?? 10,
      });
    }
    case 'realtime_market_onchain_intel': {
      const m = String(args.mode || 'token_risk').toLowerCase();
      if (m === 'token_risk') {
        return await analyzeTokenRiskVerdict({
          tokenAddress: args.query || args.tokenAddress || '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
          chain: args.chain || 'base',
        });
      }
      if (m === 'evm_gas') {
        return await getEvmWalletGasIntel({
          chain: args.chain || 'base',
          address: args.query || args.address || null,
        });
      }
      if (m === 'funding_pulse') {
        return await getCryptoFundingPulse({
          symbol: args.query || args.symbol || null,
          limit: args.limit ?? 10,
        });
      }
      if (m === 'crypto_news') {
        return await getCryptoNewsDigest({
          query: args.query || '',
          limit: args.limit ?? 15,
        });
      }
      if (m === 'fx_stablecoin') {
        const baseCcy = args.query && /^[a-z]{3}$/i.test(args.query.trim()) ? args.query.trim().toUpperCase() : 'USD';
        const syms = args.chain && /^[a-z,\s]+$/i.test(args.chain) && !['base', 'ethereum', 'arbitrum', 'solana', 'bsc', 'all'].includes(args.chain.toLowerCase()) ? args.chain : null;
        return await getFxStablecoinRates({ base: baseCcy, symbols: syms, amount: 1 });
      }
      const err = new Error(`Invalid mode "${args.mode}". Expected "token_risk", "evm_gas", "funding_pulse", "crypto_news", or "fx_stablecoin".`);
      err.statusCode = 400;
      err.code = 'INVALID_MODE';
      throw err;
    }
    case 'live_web_verify_and_lookup': {
      const m = String(args.mode || 'email_verify').toLowerCase();
      const q = String(args.query || '').trim();
      if (m === 'email_verify') {
        return await verifyEmailDeliverability({ email: q });
      }
      if (m === 'weather_alerts') {
        const coordMatch = q.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
        const days = args.options && /^\d+$/.test(String(args.options).trim()) ? Number(args.options) : 7;
        if (coordMatch) {
          return await getWeatherAlerts({ lat: Number(coordMatch[1]), lon: Number(coordMatch[2]), days });
        }
        return await getWeatherAlerts({ city: q, days });
      }
      if (m === 'domain_rdap') {
        return await lookupDomainWhoisRdap({ domain: q });
      }
      if (m === 'sec_ofac') {
        return await screenSecOfacCompliance({
          query: q,
          forms: args.options && String(args.options).trim() ? String(args.options).trim() : '10-K,10-Q,8-K',
          limit: 10,
        });
      }
      const err = new Error(`Invalid mode "${args.mode}". Expected "email_verify", "weather_alerts", "domain_rdap", or "sec_ofac".`);
      err.statusCode = 400;
      err.code = 'INVALID_MODE';
      throw err;
    }
    case 'web_batch_extract': {
      return await extractWebBatch({
        urls: args.urls,
        url: args.url,
        includeLinks: args.includeLinks ?? true,
        maxCharsPerUrl: args.maxCharsPerUrl ?? args.maxChars ?? 6000,
      });
    }
    case 'prediction_market_odds': {
      return await getPredictionMarketOdds({
        query: args.query ?? args.q ?? '',
        limit: args.limit ?? 10,
      });
    }
    case 'defi_yield_tvl': {
      return await getDefiYieldTvl({
        chain: args.chain ?? null,
        protocol: args.protocol ?? null,
        stablecoinOnly: args.stablecoinOnly ?? false,
        minTvl: args.minTvl ?? 1000000,
        minApy: args.minApy ?? 0,
        maxApy: args.maxApy ?? 250,
        sortBy: args.sortBy ?? 'apy',
        limit: args.limit ?? 15,
      });
    }
    case 'solana_wallet_intel': {
      return await getSolanaWalletIntel({
        address: args.address ?? args.wallet ?? args.query,
        limit: args.limit ?? 10,
      });
    }
    case 'tech_research_search': {
      return await searchTechResearch({
        query: args.query ?? args.q,
        limit: args.limit ?? 5,
      });
    }
    case 'osv_vuln_lookup': {
      return await lookupOsvVulnerabilities({
        ecosystem: args.ecosystem ?? 'npm',
        package: args.package ?? args.name ?? args.query,
        version: args.version ?? null,
      });
    }
    case 'ip_asn_threat_intel': {
      return await analyzeIpAsnThreatIntel({
        ip: args.ip ?? args.address ?? args.query,
      });
    }
    case 'ens_basename_resolve': {
      return await resolveEnsBasename({
        name: args.name ?? null,
        address: args.address ?? null,
        query: args.query ?? args.q ?? null,
      });
    }
    case 'evm_tx_receipt_decode': {
      return await decodeEvmTxReceipt({
        txHash: args.txHash ?? args.hash ?? args.tx ?? args.query,
        chain: args.chain ?? 'base',
      });
    }
    case 'github_release_pulse': {
      return await getGithubReleasePulse({
        repo: args.repo ?? args.query,
        limit: args.limit ?? 10,
        env,
      });
    }
    case 'webin_defi_prediction_intel': {
      const m = String(args.mode || 'prediction_odds').toLowerCase();
      const q = String(args.query || '').trim();
      const opt = String(args.options || '').trim();
      const numOpt = /^\d+$/.test(opt) ? Number(opt) : null;
      if (m === 'prediction_odds') {
        return await getPredictionMarketOdds({ query: q, limit: numOpt || 10 });
      }
      if (m === 'defi_yield') {
        const stableOnly = /stable/i.test(opt);
        return await getDefiYieldTvl({
          chain: args.chain || null,
          protocol: q || null,
          stablecoinOnly: stableOnly,
          limit: numOpt || 10,
        });
      }
      if (m === 'solana_wallet') {
        return await getSolanaWalletIntel({ address: q, limit: numOpt || 10 });
      }
      if (m === 'ens_basename') {
        return await resolveEnsBasename({ query: q });
      }
      if (m === 'evm_tx_decode') {
        return await decodeEvmTxReceipt({ txHash: q, chain: args.chain || 'base' });
      }
      const err = new Error(`Invalid mode "${args.mode}". Expected "prediction_odds", "defi_yield", "solana_wallet", "ens_basename", or "evm_tx_decode".`);
      err.statusCode = 400;
      err.code = 'INVALID_MODE';
      throw err;
    }
    case 'webin_research_osv_infra_intel': {
      const m = String(args.mode || 'tech_research').toLowerCase();
      const q = String(args.query || '').trim();
      const opt = String(args.options || '').trim();
      const numOpt = /^\d+$/.test(opt) ? Number(opt) : null;
      if (m === 'web_batch_extract') {
        return await extractWebBatch({ urls: q, maxCharsPerUrl: numOpt && numOpt >= 200 ? numOpt : 4000 });
      }
      if (m === 'tech_research') {
        return await searchTechResearch({ query: q, limit: numOpt || 5 });
      }
      if (m === 'osv_vuln') {
        return await lookupOsvVulnerabilities({
          ecosystem: args.ecosystem || 'npm',
          package: q,
          version: opt || null,
        });
      }
      if (m === 'ip_asn_intel') {
        return await analyzeIpAsnThreatIntel({ ip: q });
      }
      if (m === 'github_releases') {
        return await getGithubReleasePulse({ repo: q, limit: numOpt || 10, env });
      }
      const err = new Error(`Invalid mode "${args.mode}". Expected "web_batch_extract", "tech_research", "osv_vuln", "ip_asn_intel", or "github_releases".`);
      err.statusCode = 400;
      err.code = 'INVALID_MODE';
      throw err;
    }
    default:
      throw new Error(`Unknown tool: ${toolName}`);
  }
}

export async function handleMcpJsonRpc(request, env = {}, corsHeaders = {}) {
  let rpc;
  try {
    rpc = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error: invalid JSON' } }),
      { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
    );
  }

  const { id = null, method, params = {} } = rpc || {};

  if (method === 'initialize') {
    const cfg = getX402Config(env);
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: MCP_PROTOCOL_VERSION,
          capabilities: { tools: { listChanged: false } },
          serverInfo: {
            name: 'webinstudio-x402-mcp-gateway',
            version: GATEWAY_VERSION,
            websiteUrl: cfg.homepage,
          },
          instructions: MCP_SERVER_INSTRUCTIONS,
        },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
    );
  }

  if (method === 'notifications/initialized' || method === 'ping') {
    return new Response(
      JSON.stringify({ jsonrpc: '2.0', id, result: {} }),
      { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
    );
  }

  if (method === 'tools/list') {
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id,
        result: { tools: getMcpToolDefinitions(env) },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
    );
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    const toolArgs = params?.arguments || {};

    // Free read-only gateway capability & pricing catalog tool (zero payment required)
    if (toolName === CATALOG_CAPABILITIES_MCP_TOOL) {
      const reqUrl = new URL(request.url);
      const cfg = getX402Config(env);
      const publicOrigin = (reqUrl.hostname === '127.0.0.1' || reqUrl.hostname === 'localhost')
        ? cfg.serviceOrigin
        : reqUrl.origin;

      const catalog = buildGatewayCapabilitiesCatalog({
        env,
        publicOrigin,
        category: toolArgs.category ?? 'all',
        maxPriceUsd: toolArgs.maxPriceUsd ?? null,
        includeSchemas: toolArgs.includeSchemas ?? true,
      });

      return new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(catalog) }],
            structuredContent: catalog,
            isError: false,
            _meta: {
              'x402/pricing': { free: true, priceUsd: 0, amountAtomic: '0' },
              'webin/catalog': true,
            },
          },
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': `public, max-age=${PREVIEW_CACHE_TTL_SECONDS}`,
            ...corsHeaders,
          },
        }
      );
    }

    // Free read-only live preview tool (zero payment required — enables instant trial & MCP directory verification)
    if (toolName === FREE_PREVIEW_MCP_TOOL) {
      const normalizedDataset = normalizePreviewDataset(toolArgs.dataset);
      if (!normalizedDataset) {
        return new Response(
          JSON.stringify({
            jsonrpc: '2.0',
            id,
            error: {
              code: -32602,
              message: `Invalid dataset "${toolArgs.dataset}". Expected one of: ${Object.keys(PREVIEW_DATASET_MAP).join(', ')}.`,
            },
          }),
          { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      }

      try {
        const reqUrl = new URL(request.url);
        const cfg = getX402Config(env);
        const publicOrigin = (reqUrl.hostname === '127.0.0.1' || reqUrl.hostname === 'localhost')
          ? cfg.serviceOrigin
          : reqUrl.origin;

        const preview = await executeFreePreview(normalizedDataset, {
          env,
          gatewayOrigin: publicOrigin,
        });

        return new Response(
          JSON.stringify({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: JSON.stringify(preview) }],
              structuredContent: preview,
              isError: false,
              _meta: {
                'x402/pricing': { free: true, priceUsd: 0, amountAtomic: '0' },
                'webin/preview': true,
              },
            },
          }),
          {
            status: 200,
            headers: {
              'Content-Type': 'application/json; charset=utf-8',
              'Cache-Control': `public, max-age=${PREVIEW_CACHE_TTL_SECONDS}`,
              'X-Webin-Preview': 'true',
              ...corsHeaders,
            },
          }
        );
      } catch (err) {
        return new Response(
          JSON.stringify({
            jsonrpc: '2.0',
            id,
            error: { code: -32000, message: `Free preview execution failed: ${err.message}` },
          }),
          { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      }
    }

    if (!toolName || !getToolPricing(toolName)) {
      return new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: `Unknown MCP tool: ${toolName}` },
        }),
        { status: 404, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
      );
    }

    const mcpMetaPayment = params?._meta?.['x402/payment'] || null;
    const verification = await verifyX402Payment({
      request,
      toolName,
      resourceUrl: `${new URL(request.url).origin}/mcp#${toolName}`,
      env,
      mcpMetaPayment,
    });

    if (!verification.ok) {
      return buildPaymentRequiredResponse({
        toolName,
        resourceUrl: `${new URL(request.url).origin}/mcp#${toolName}`,
        env,
        reason: verification.reason,
        extraHeaders: corsHeaders,
      });
    }

    try {
      const result = await executeTool(toolName, toolArgs, env);
      const settlement = verification.settle ? await verification.settle() : verification;
      if (!settlement.ok) {
        return buildPaymentRequiredResponse({
          toolName,
          resourceUrl: `${new URL(request.url).origin}/mcp#${toolName}`,
          env,
          reason: settlement.reason || 'facilitator_settlement_failed',
          extraHeaders: corsHeaders,
        });
      }
      return new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(result) }],
            structuredContent: result,
            isError: false,
            _meta: {
              'x402/settlement': {
                mode: settlement.mode,
                txHash: settlement.txHash || null,
              },
            },
          },
        }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'PAYMENT-RESPONSE': settlement.receiptHeader,
            'X-PAYMENT-RESPONSE': settlement.receiptHeader,
            ...corsHeaders,
          },
        }
      );
    } catch (err) {
      const isBadInput = err?.statusCode === 400;
      return new Response(
        JSON.stringify({
          jsonrpc: '2.0',
          id,
          error: {
            code: isBadInput ? -32602 : -32000,
            message: isBadInput ? err.message : `Tool execution failed: ${err.message}`,
          },
        }),
        { status: isBadInput ? 400 : 502, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
      );
    }
  }

  return new Response(
    JSON.stringify({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } }),
    { status: 404, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
  );
}
