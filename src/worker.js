import openapiSpec from '../openapi.json' with { type: 'json' };
import serverManifest from '../server.json' with { type: 'json' };
import {
  TOOL_PRICING,
  buildPaymentRequiredResponse,
  getX402Config,
  verifyX402Payment,
} from './x402.js';
import {
  CATALOG_CAPABILITIES_MCP_TOOL,
  FREE_PREVIEW_MCP_TOOL,
  GATEWAY_VERSION,
  MCP_PROTOCOL_VERSION,
  MCP_SERVER_INSTRUCTIONS,
  executeTool,
  getMcpToolDefinitions,
  handleMcpJsonRpc,
} from './mcp.js';
import {
  PREVIEW_CACHE_TTL_SECONDS,
  PREVIEW_DATASET_MAP,
  executeFreePreview,
} from './preview.js';
import { renderPlaygroundHtml } from './playground.js';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, PAYMENT-SIGNATURE, X-PAYMENT, X-DEV-BYPASS-TOKEN, X-RapidAPI-Proxy-Secret, X-Webin-Api-Key, Mcp-Session-Id',
  'Access-Control-Expose-Headers': 'PAYMENT-REQUIRED, X-PAYMENT-REQUIRED, PAYMENT-RESPONSE, X-PAYMENT-RESPONSE, X-Webin-Preview, X-Webin-Auth-Mode',
};

const REST_ROUTES = {
  '/v1/web-batch-extract': 'web_batch_extract',
  '/v1/prediction-market-odds': 'prediction_market_odds',
  '/v1/defi-yield-tvl': 'defi_yield_tvl',
  '/v1/solana-wallet-intel': 'solana_wallet_intel',
  '/v1/tech-research-search': 'tech_research_search',
  '/v1/osv-vuln-lookup': 'osv_vuln_lookup',
  '/v1/ip-asn-threat-intel': 'ip_asn_threat_intel',
  '/v1/ens-basename-resolve': 'ens_basename_resolve',
  '/v1/evm-tx-receipt-decode': 'evm_tx_receipt_decode',
  '/v1/github-release-pulse': 'github_release_pulse',
  '/v1/token-risk-verdict': 'token_risk_verdict',
  '/v1/email-verify': 'email_deliverability_verify',
  '/v1/evm-wallet-gas-intel': 'evm_wallet_gas_intel',
  '/v1/crypto-funding-pulse': 'crypto_funding_pulse',
  '/v1/crypto-news-digest': 'crypto_news_digest',
  '/v1/weather-alerts': 'weather_alerts',
  '/v1/fx-stablecoin-rates': 'fx_stablecoin_rates',
  '/v1/domain-whois-rdap': 'domain_whois_rdap',
  '/v1/sec-ofac-compliance': 'sec_ofac_compliance',
  '/v1/saas-pricing': 'saas_pricing_changelog_monitor',
  '/v1/kr-corporate-signals': 'kr_corporate_public_signals',
  '/v1/ai-mcp-intel': 'ai_model_mcp_security_intel',
  '/v1/url-to-markdown': 'url_to_clean_markdown',
  '/v1/domain-security-audit': 'domain_dns_email_security_audit',
  '/v1/package-risk-brief': 'package_osv_risk_brief',
  '/v1/prompt-injection-scan': 'prompt_injection_unicode_firewall',
  '/v1/github-repo-intel': 'github_repo_due_diligence',
  '/v1/url-safety-check': 'url_phishing_ssrf_safety_check',
  '/v1/json-repair-validate': 'llm_json_repair_and_validate',
  '/v1/pii-secret-redact': 'pii_secret_redactor',
  '/v1/sql-safety-lint': 'sql_safety_lint',
  '/v1/cron-schedule-explain': 'cron_schedule_explain',
  '/v1/jwt-inspect-audit': 'jwt_inspect_audit',
  '/v1/markdown-table-to-json': 'markdown_table_to_json',
  '/v1/regex-redos-audit': 'regex_redos_audit',
  '/v1/robots-llms-audit': 'robots_llms_audit',
  '/v1/http-headers-audit': 'http_headers_audit',
  '/v1/dependency-manifest-audit': 'dependency_manifest_audit',
  '/v1/mcp-config-audit': 'mcp_config_audit',
};

const PREVIEW_ROUTES = {
  '/v1/preview/web-batch-extract': 'web-batch-extract',
  '/v1/preview/prediction-market-odds': 'prediction-market-odds',
  '/v1/preview/defi-yield-tvl': 'defi-yield-tvl',
  '/v1/preview/solana-wallet-intel': 'solana-wallet-intel',
  '/v1/preview/tech-research-search': 'tech-research-search',
  '/v1/preview/osv-vuln-lookup': 'osv-vuln-lookup',
  '/v1/preview/ip-asn-threat-intel': 'ip-asn-threat-intel',
  '/v1/preview/ens-basename-resolve': 'ens-basename-resolve',
  '/v1/preview/evm-tx-receipt-decode': 'evm-tx-receipt-decode',
  '/v1/preview/github-release-pulse': 'github-release-pulse',
  '/v1/preview/token-risk-verdict': 'token-risk-verdict',
  '/v1/preview/email-verify': 'email-verify',
  '/v1/preview/evm-wallet-gas-intel': 'evm-wallet-gas-intel',
  '/v1/preview/crypto-funding-pulse': 'crypto-funding-pulse',
  '/v1/preview/crypto-news-digest': 'crypto-news-digest',
  '/v1/preview/weather-alerts': 'weather-alerts',
  '/v1/preview/fx-stablecoin-rates': 'fx-stablecoin-rates',
  '/v1/preview/domain-whois-rdap': 'domain-whois-rdap',
  '/v1/preview/sec-ofac-compliance': 'sec-ofac-compliance',
  '/v1/preview/ai-mcp-intel': 'ai-mcp-intel',
  '/v1/preview/kr-corporate-signals': 'kr-corporate-signals',
  '/v1/preview/saas-pricing': 'saas-pricing',
  '/v1/preview/url-to-markdown': 'url-to-markdown',
  '/v1/preview/domain-security-audit': 'domain-security-audit',
  '/v1/preview/package-risk-brief': 'package-risk-brief',
  '/v1/preview/prompt-injection-scan': 'prompt-injection-scan',
  '/v1/preview/github-repo-intel': 'github-repo-intel',
  '/v1/preview/url-safety-check': 'url-safety-check',
  '/v1/preview/json-repair-validate': 'json-repair-validate',
  '/v1/preview/pii-secret-redact': 'pii-secret-redact',
  '/v1/preview/sql-safety-lint': 'sql-safety-lint',
  '/v1/preview/cron-schedule-explain': 'cron-schedule-explain',
  '/v1/preview/jwt-inspect-audit': 'jwt-inspect-audit',
  '/v1/preview/markdown-table-to-json': 'markdown-table-to-json',
  '/v1/preview/regex-redos-audit': 'regex-redos-audit',
  '/v1/preview/robots-llms-audit': 'robots-llms-audit',
  '/v1/preview/http-headers-audit': 'http-headers-audit',
  '/v1/preview/dependency-manifest-audit': 'dependency-manifest-audit',
  '/v1/preview/mcp-config-audit': 'mcp-config-audit',
};

const POST_ENABLED_PREVIEWS = new Set([
  '/v1/preview/json-repair-validate',
  '/v1/preview/pii-secret-redact',
  '/v1/preview/sql-safety-lint',
  '/v1/preview/cron-schedule-explain',
  '/v1/preview/jwt-inspect-audit',
  '/v1/preview/markdown-table-to-json',
  '/v1/preview/regex-redos-audit',
  '/v1/preview/dependency-manifest-audit',
  '/v1/preview/mcp-config-audit',
]);

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

export default {
  async fetch(request, env = {}) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    const cfg = getX402Config(env);

    const publicOrigin = (url.hostname === '127.0.0.1' || url.hostname === 'localhost')
      ? cfg.serviceOrigin
      : url.origin;

    // 1. Root catalog (JSON for API/agents/crawlers) or Interactive Developer Playground (HTML for browsers)
    if (request.method === 'GET' && pathname === '/') {
      const accept = (request.headers.get('Accept') || '').toLowerCase();
      const forceJson = url.searchParams.get('format') === 'json';
      if (!forceJson && accept.includes('text/html')) {
        const html = renderPlaygroundHtml({
          publicOrigin,
          cfg,
          version: GATEWAY_VERSION,
        });
        return new Response(html, {
          status: 200,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'public, max-age=120',
            Vary: 'Accept',
            ...CORS_HEADERS,
          },
        });
      }

      return jsonResponse({
        service: env.SERVICE_NAME || 'Webin Studio x402 Paid MCP Intelligence Gateway',
        version: GATEWAY_VERSION,
        provider: 'Webin Studio (웹인스튜디오, 145-65-00656)',
        homepage: cfg.homepage,
        gatewayUrl: publicOrigin,
        support: cfg.supportEmail,
        protocols: {
          mcp: {
            endpoint: '/mcp',
            url: `${publicOrigin}/mcp`,
            transport: 'streamable-http',
            protocolVersion: MCP_PROTOCOL_VERSION,
            catalogTool: CATALOG_CAPABILITIES_MCP_TOOL,
            freePreviewTool: FREE_PREVIEW_MCP_TOOL,
          },
          x402: {
            version: 2,
            network: cfg.network,
            asset: cfg.asset,
            symbol: 'USDC',
            payTo: cfg.payTo,
            facilitator: cfg.facilitatorUrl,
            settlementOrder: 'verify-execute-settle',
          },
        },
        discovery: {
          x402Manifest: '/.well-known/x402.json',
          x402Alias: '/.well-known/x402',
          mcpManifest: '/.well-known/mcp.json',
          agentCard: '/.well-known/agent.json',
          llmsTxt: '/llms.txt',
          mcpRegistryServerJson: '/server.json',
          openApiSpec: '/openapi.json',
          health: '/health',
          freePreviews: {
            webBatchExtract: '/v1/preview/web-batch-extract',
            predictionMarketOdds: '/v1/preview/prediction-market-odds',
            defiYieldTvl: '/v1/preview/defi-yield-tvl',
            solanaWalletIntel: '/v1/preview/solana-wallet-intel',
            techResearchSearch: '/v1/preview/tech-research-search',
            osvVulnLookup: '/v1/preview/osv-vuln-lookup',
            ipAsnThreatIntel: '/v1/preview/ip-asn-threat-intel',
            ensBasenameResolve: '/v1/preview/ens-basename-resolve',
            evmTxReceiptDecode: '/v1/preview/evm-tx-receipt-decode',
            githubReleasePulse: '/v1/preview/github-release-pulse',
            tokenRiskVerdict: '/v1/preview/token-risk-verdict',
            emailVerify: '/v1/preview/email-verify',
            evmWalletGasIntel: '/v1/preview/evm-wallet-gas-intel',
            cryptoFundingPulse: '/v1/preview/crypto-funding-pulse',
            cryptoNewsDigest: '/v1/preview/crypto-news-digest',
            weatherAlerts: '/v1/preview/weather-alerts',
            fxStablecoinRates: '/v1/preview/fx-stablecoin-rates',
            domainWhoisRdap: '/v1/preview/domain-whois-rdap',
            secOfacCompliance: '/v1/preview/sec-ofac-compliance',
            promptInjectionScan: '/v1/preview/prompt-injection-scan',
            piiSecretRedact: '/v1/preview/pii-secret-redact',
            sqlSafetyLint: '/v1/preview/sql-safety-lint',
            cronScheduleExplain: '/v1/preview/cron-schedule-explain',
            jwtInspectAudit: '/v1/preview/jwt-inspect-audit',
            markdownTableToJson: '/v1/preview/markdown-table-to-json',
            regexRedosAudit: '/v1/preview/regex-redos-audit',
            robotsLlmsAudit: '/v1/preview/robots-llms-audit',
            httpHeadersAudit: '/v1/preview/http-headers-audit',
            dependencyManifestAudit: '/v1/preview/dependency-manifest-audit',
            mcpConfigAudit: '/v1/preview/mcp-config-audit',
            urlSafetyCheck: '/v1/preview/url-safety-check',
            jsonRepairValidate: '/v1/preview/json-repair-validate',
            urlToMarkdown: '/v1/preview/url-to-markdown',
            githubRepoIntel: '/v1/preview/github-repo-intel',
            domainSecurityAudit: '/v1/preview/domain-security-audit',
            packageRiskBrief: '/v1/preview/package-risk-brief',
            aiMcpIntel: '/v1/preview/ai-mcp-intel',
            saasPricing: '/v1/preview/saas-pricing',
            krCorporateSignals: '/v1/preview/kr-corporate-signals',
          },
        },
        freePreviews: Object.values(PREVIEW_DATASET_MAP).map((entry) => ({
          dataset: entry.dataset,
          endpoint: `GET ${entry.previewPath}`,
          url: `${publicOrigin}${entry.previewPath}`,
          mcpTool: FREE_PREVIEW_MCP_TOOL,
          mcpArguments: { dataset: entry.dataset },
          priceUsd: 0,
        })),
        tools: Object.entries(TOOL_PRICING).map(([name, info]) => ({
          name,
          restEndpoint: `POST ${info.restPath}`,
          freePreviewEndpoint: `GET ${info.previewPath}`,
          mcpTool: info.mcpTool !== undefined ? info.mcpTool : name,
          priceUsd: info.priceUsd,
          amountAtomicUsdc: info.amountAtomic,
          description: info.description,
        })),
      }, 200, { Vary: 'Accept' });
    }

    if (request.method === 'GET' && pathname === '/health') {
      return jsonResponse({
        status: 'ok',
        service: 'webinstudio-x402-mcp-gateway',
        version: GATEWAY_VERSION,
        provider: 'Webin Studio',
        timestamp: new Date().toISOString(),
        x402Network: cfg.network,
        facilitator: cfg.facilitatorUrl,
        verifyMode: cfg.verifyMode,
      });
    }

    if (request.method === 'GET' && (pathname === '/mcp/.well-known/glama.json' || pathname === '/.well-known/glama.json')) {
      return jsonResponse({
        $schema: 'https://glama.ai/mcp/schemas/connector.json',
        claim: 'glama_claim_sGVCrd1GxshXDR6ols10J3rcgtnTbYCI',
      });
    }

    if ((request.method === 'GET' || request.method === 'HEAD') && (pathname === '/favicon.ico' || pathname === '/icon.png')) {
      return new Response(null, {
        status: 302,
        headers: {
          Location: cfg.iconUrl,
          'Cache-Control': 'public, max-age=86400',
          ...CORS_HEADERS,
        },
      });
    }

    if ((request.method === 'GET' || request.method === 'HEAD') && pathname === '/favicon.svg') {
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect x="1" y="1" width="34" height="34" rx="9" fill="#0F172A" stroke="#2D426B" stroke-width="1.5"/><path d="M9.5 12L13.5 24.5L18 14.5L22.5 24.5L26.5 12" fill="none" stroke="#22C58B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="9.5" r="2" fill="#818CF8"/></svg>';
      return new Response(request.method === 'HEAD' ? null : svg, {
        status: 200,
        headers: {
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'public, max-age=86400',
          ...CORS_HEADERS,
        },
      });
    }

    // Crawler-standard x402 v1 discovery document (flat string array of paid resource URLs)
    if (request.method === 'GET' && pathname === '/.well-known/x402') {
      return jsonResponse({
        version: 1,
        resources: Object.values(TOOL_PRICING).map((info) => `${publicOrigin}${info.restPath}`),
        instructions: `Webin Studio x402 API Gateway (v${GATEWAY_VERSION}) — ${Object.keys(TOOL_PRICING).length} Base Mainnet USDC endpoints ($0.001-$0.04/call). OpenAPI 3.1 at /openapi.json, Streamable HTTP MCP at /mcp, free previews at /v1/preview/*.`,
      });
    }

    // Full rich x402 v2 JSON catalog manifest
    if (request.method === 'GET' && pathname === '/.well-known/x402.json') {
      return jsonResponse({
        x402Version: 2,
        version: GATEWAY_VERSION,
        serviceName: 'Webin Studio',
        provider: 'Webin Studio',
        iconUrl: cfg.iconUrl,
        homepage: cfg.homepage,
        support: cfg.supportEmail,
        network: cfg.network,
        asset: cfg.asset,
        payTo: cfg.payTo,
        facilitator: cfg.facilitatorUrl,
        resources: Object.entries(TOOL_PRICING).map(([toolName, info]) => ({
          toolName,
          url: `${publicOrigin}${info.restPath}`,
          previewUrl: `${publicOrigin}${info.previewPath}`,
          mcpEndpoint: `${publicOrigin}/mcp`,
          scheme: 'exact',
          amount: info.amountAtomic,
          maxAmountRequired: info.amountAtomic,
          priceUsd: info.priceUsd,
          tags: info.tags || [],
          description: info.description,
        })),
      });
    }

    if (request.method === 'GET' && pathname === '/.well-known/agent.json') {
      return jsonResponse({
        name: 'Webin Studio x402 Intelligence Gateway',
        description:
          '39 pay-per-call Base Mainnet USDC (x402 v2, $0.001-$0.04/call) real-time DeFi, prediction markets, multi-chain onchain, web batch extraction, research, OSV CVE, IP/ASN, compliance & AI security APIs over REST and 19 Grade-A Streamable HTTP MCP tools with 39 free live previews.',
        url: publicOrigin,
        iconUrl: cfg.iconUrl,
        provider: { organization: 'Webin Studio', url: cfg.homepage },
        version: GATEWAY_VERSION,
        capabilities: { streaming: false, mcp: `${publicOrigin}/mcp`, x402: true },
        authentication: { schemes: ['none', 'x402', 'apiKey'] },
        skills: Object.entries(TOOL_PRICING).map(([id, info]) => ({
          id,
          name: id,
          description: info.description,
          endpoint: `${publicOrigin}${info.restPath}`,
          freePreview: `${publicOrigin}${info.previewPath}`,
          priceUsd: info.priceUsd,
          tags: info.tags || [],
        })),
      });
    }

    if (request.method === 'GET' && pathname === '/llms.txt') {
      const totalPaid = Object.keys(TOOL_PRICING).length;
      const llmsText = [
        `# Webin Studio x402 Paid MCP Intelligence Gateway (v${GATEWAY_VERSION})`,
        '',
        `> ${totalPaid} Free live previews + ${totalPaid} pay-per-call Base Mainnet USDC (x402 v2, $0.001-$0.04/call) real-time DeFi, prediction markets, multi-chain onchain, web extraction, research, OSV CVE, IP/ASN, compliance & AI security guardrail APIs over Streamable HTTP MCP (19 Grade-A tools) and REST by Webin Studio. Zero API keys, zero signup.`,
        '',
        `## Free Live Preview Endpoints (No Payment Required — All ${totalPaid} Datasets)`,
        ...Object.entries(TOOL_PRICING).map(
          ([, info]) => `- GET ${publicOrigin}${info.previewPath} — Free live preview (${info.datasetSlug})`
        ),
        `- POST ${publicOrigin}/mcp (tool: list_gateway_capabilities) — Free structured catalog of all ${totalPaid} paid APIs, pricing, preview URLs & input schemas`,
        `- POST ${publicOrigin}/mcp (tool: webin_free_sample) — Free read-only MCP preview tool across all ${totalPaid} datasets`,
        '',
        `## Paid x402 Endpoints (${totalPaid} Live Base Mainnet USDC Routes, eip155:8453, exact EIP-3009)`,
        ...Object.entries(TOOL_PRICING).map(
          ([, info]) => `- GET/POST ${publicOrigin}${info.restPath} — $${info.priceUsd} USDC/call (${info.description})`
        ),
        '',
        '## Discovery & Machine Specs',
        `- MCP Endpoint: ${publicOrigin}/mcp (19 Grade-A tools: 2 free discovery/preview + 17 paid x402 tools)`,
        `- Official MCP Registry: kr.co.webinstudio/x402-intelligence-gateway`,
        `- x402 Crawler Index: ${publicOrigin}/.well-known/x402`,
        `- x402 Rich Manifest: ${publicOrigin}/.well-known/x402.json`,
        `- OpenAPI 3.1 (x-payment-info): ${publicOrigin}/openapi.json`,
        `- Agent Card: ${publicOrigin}/.well-known/agent.json`,
        `- Homepage: ${cfg.homepage}`,
      ].join('\n');
      return new Response(llmsText, {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=300',
          ...CORS_HEADERS,
        },
      });
    }

    if (request.method === 'GET' && pathname === '/.well-known/mcp.json') {
      return jsonResponse({
        name: 'webinstudio-x402-mcp-gateway',
        version: GATEWAY_VERSION,
        homepage: cfg.homepage,
        protocolVersion: MCP_PROTOCOL_VERSION,
        endpoint: `${url.origin}/mcp`,
        transport: 'streamable-http',
        paymentProtocol: 'x402-v2',
        instructions: MCP_SERVER_INSTRUCTIONS,
        catalogTool: CATALOG_CAPABILITIES_MCP_TOOL,
        freePreviewTool: FREE_PREVIEW_MCP_TOOL,
        tools: getMcpToolDefinitions(env),
      });
    }

    if (request.method === 'GET' && pathname === '/openapi.json') {
      return jsonResponse(openapiSpec);
    }

    if (request.method === 'GET' && (pathname === '/server.json' || pathname === '/.well-known/mcp/server.json')) {
      return jsonResponse(serverManifest);
    }

    // 2. FREE Live Preview REST endpoints (zero payment required, capped sample + x402 upgrade block)
    const isPreviewMatch =
      PREVIEW_ROUTES[pathname] &&
      (request.method === 'GET' || (request.method === 'POST' && POST_ENABLED_PREVIEWS.has(pathname)));

    if (isPreviewMatch) {
      const dataset = PREVIEW_ROUTES[pathname];
      const bypassCache = url.searchParams.get('fresh') === '1';
      const queryParams = {};

      if (request.method === 'POST') {
        try {
          const text = await request.text();
          const bodyObj = text ? JSON.parse(text) : {};
          for (const key of ['raw', 'requiredKeys', 'text', 'mode', 'placeholderStyle', 'sql', 'dialect', 'expression', 'token', 'markdown', 'pattern', 'content', 'format', 'filename']) {
            if (bodyObj[key] !== undefined) queryParams[key] = bodyObj[key];
          }
        } catch {
          return jsonResponse({ error: 'Invalid JSON request body' }, 400);
        }
      } else {
        for (const key of ['text', 'filename', 'repo', 'url', 'raw', 'mode', 'placeholderStyle', 'sql', 'dialect', 'expression', 'token', 'markdown', 'pattern', 'content', 'format']) {
          if (url.searchParams.has(key)) queryParams[key] = url.searchParams.get(key);
        }
        if (url.searchParams.has('strict')) {
          queryParams.strict = url.searchParams.get('strict') !== 'false' && url.searchParams.get('strict') !== '0';
        }
        if (url.searchParams.has('requiredKeys')) {
          queryParams.requiredKeys = url.searchParams
            .get('requiredKeys')
            .split(',')
            .map((k) => k.trim())
            .filter(Boolean);
        }
      }

      try {
        const preview = await executeFreePreview(dataset, {
          env,
          gatewayOrigin: publicOrigin,
          bypassCache,
          queryParams,
        });
        return jsonResponse(preview, 200, {
          'Cache-Control': `public, max-age=${PREVIEW_CACHE_TTL_SECONDS}`,
          'X-Webin-Preview': 'true',
        });
      } catch (err) {
        if (err?.statusCode === 400) {
          return jsonResponse({ error: err.code || 'Invalid Request', dataset, details: err.message }, 400);
        }
        return jsonResponse({ error: 'Preview execution failed', dataset, details: err.message }, 502);
      }
    }

    // 3. MCP Streamable HTTP JSON-RPC endpoint
    if (request.method === 'POST' && pathname === '/mcp') {
      return await handleMcpJsonRpc(request, env, CORS_HEADERS);
    }

    // 4. Direct x402 Paid REST endpoints wrapping all 10 tools (supports POST JSON & GET query params; verify -> execute -> settle)
    if ((request.method === 'POST' || request.method === 'GET') && REST_ROUTES[pathname]) {
      const toolName = REST_ROUTES[pathname];
      const resourceUrl = `${publicOrigin}${pathname}`;
      const verification = await verifyX402Payment({
        request,
        toolName,
        resourceUrl,
        env,
      });

      if (!verification.ok) {
        return buildPaymentRequiredResponse({
          toolName,
          resourceUrl,
          env,
          method: request.method,
          reason: verification.reason,
          extraHeaders: CORS_HEADERS,
        });
      }

      let args = {};
      if (request.method === 'POST') {
        try {
          const text = await request.text();
          args = text ? JSON.parse(text) : {};
        } catch {
          return jsonResponse({ error: 'Invalid JSON request body' }, 400);
        }
      } else {
        const sp = url.searchParams;
        args._source = 'get';
        if (sp.has('tickers')) {
          args.tickers = sp.get('tickers').split(',').map((t) => t.trim()).filter(Boolean);
        }
        if (sp.has('includeMarketOverview')) {
          args.includeMarketOverview = sp.get('includeMarketOverview') !== 'false' && sp.get('includeMarketOverview') !== '0';
        }
        if (sp.has('registryKeyword')) {
          args.registryKeyword = sp.get('registryKeyword');
        }
        if (sp.has('disclosuresPerTicker')) {
          args.disclosuresPerTicker = Math.min(20, Math.max(1, Number(sp.get('disclosuresPerTicker')) || 5));
        }
        if (sp.has('providerFilter')) {
          args.providerFilter = sp.get('providerFilter').split(',').map((p) => p.trim()).filter(Boolean);
        }
        if (sp.has('topModelsLimit')) {
          args.topModelsLimit = Math.min(50, Math.max(1, Number(sp.get('topModelsLimit')) || 10));
        }
        if (sp.has('includeMcpEcosystem')) {
          args.includeMcpEcosystem = sp.get('includeMcpEcosystem') !== 'false' && sp.get('includeMcpEcosystem') !== '0';
        }
        if (sp.has('includeSecurityAudit')) {
          args.includeSecurityAudit = sp.get('includeSecurityAudit') !== 'false' && sp.get('includeSecurityAudit') !== '0';
        }
        if (sp.has('pricingUrl')) {
          args.targets = [{ vendor: sp.get('vendor') || 'Target', pricingUrl: sp.get('pricingUrl'), changelogUrl: sp.get('changelogUrl') || undefined }];
        }
        if (sp.has('url')) {
          args.url = sp.get('url');
        }
        if (sp.has('includeLinks')) {
          args.includeLinks = sp.get('includeLinks') !== 'false' && sp.get('includeLinks') !== '0';
        }
        if (sp.has('maxChars')) {
          args.maxChars = Number(sp.get('maxChars')) || 12000;
        }
        if (sp.has('domain')) {
          args.domain = sp.get('domain');
        }
        if (sp.has('name')) {
          args.name = sp.get('name');
        }
        if (sp.has('ecosystem')) {
          args.ecosystem = sp.get('ecosystem');
        }
        if (sp.has('version')) {
          args.version = sp.get('version');
        }
        if (sp.has('text')) {
          args.text = sp.get('text');
        }
        if (sp.has('filename')) {
          args.filename = sp.get('filename');
        }
        if (sp.has('strict')) {
          args.strict = sp.get('strict') !== 'false' && sp.get('strict') !== '0';
        }
        if (sp.has('repo')) {
          args.repo = sp.get('repo');
        }
        if (sp.has('raw')) {
          args.raw = sp.get('raw');
        }
        if (sp.has('requiredKeys')) {
          args.requiredKeys = sp.get('requiredKeys').split(',').map((k) => k.trim()).filter(Boolean);
        }
        for (const strParam of [
          'mode', 'placeholderStyle', 'sql', 'dialect', 'expression', 'cron', 'from', 'token', 'jwt',
          'markdown', 'pattern', 'regex', 'flags', 'flavor', 'content', 'manifest', 'format', 'input',
          'tokenAddress', 'chain', 'email', 'address', 'symbol', 'query', 'q', 'sentiment',
          'city', 'base', 'symbols', 'forms',
          'urls', 'protocol', 'sortBy', 'wallet', 'package', 'ip', 'txHash', 'hash', 'tx',
        ]) {
          if (sp.has(strParam)) args[strParam] = sp.get(strParam);
        }
        if (sp.has('q') && !sp.has('query')) args.query = sp.get('q');
        if (sp.has('limit')) args.limit = Number(sp.get('limit'));
        if (sp.has('lat')) args.lat = Number(sp.get('lat'));
        if (sp.has('lon')) args.lon = Number(sp.get('lon'));
        if (sp.has('days')) args.days = Number(sp.get('days'));
        if (sp.has('amount')) args.amount = Number(sp.get('amount'));
        if (sp.has('maxCharsPerUrl')) args.maxCharsPerUrl = Number(sp.get('maxCharsPerUrl'));
        if (sp.has('minTvl')) args.minTvl = Number(sp.get('minTvl'));
        if (sp.has('minApy')) args.minApy = Number(sp.get('minApy'));
        if (sp.has('maxApy')) args.maxApy = Number(sp.get('maxApy'));
        if (sp.has('stablecoinOnly')) {
          args.stablecoinOnly = sp.get('stablecoinOnly') !== 'false' && sp.get('stablecoinOnly') !== '0';
        }
        if (sp.has('count')) args.count = Number(sp.get('count')) || 10;
        if (sp.has('turnsPerDay')) args.turnsPerDay = Number(sp.get('turnsPerDay')) || 50;
        if (sp.has('parseTypes')) args.parseTypes = sp.get('parseTypes') !== 'false' && sp.get('parseTypes') !== '0';
      }

      try {
        const data = await executeTool(toolName, args, env);
        const settlement = verification.settle ? await verification.settle() : verification;
        if (!settlement.ok) {
          return buildPaymentRequiredResponse({
            toolName,
            resourceUrl,
            env,
            method: request.method,
            reason: settlement.reason || 'facilitator_settlement_failed',
            extraHeaders: CORS_HEADERS,
          });
        }
        return jsonResponse(data, 200, {
          'PAYMENT-RESPONSE': settlement.receiptHeader,
          'X-PAYMENT-RESPONSE': settlement.receiptHeader,
          'X-Webin-Auth-Mode': settlement.mode || 'x402',
        });
      } catch (err) {
        if (err?.statusCode === 400) {
          return jsonResponse({ error: err.code || 'Invalid Request', details: err.message }, 400);
        }
        return jsonResponse({ error: 'Execution failed', details: err.message }, 502);
      }
    }

    return jsonResponse({ error: 'Not Found', path: pathname }, 404);
  },
};
