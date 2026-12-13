# Webin Studio x402 Paid MCP Intelligence Gateway (`v2.1.0`)

[![webinstudio-plugins/webin-x402-mcp-gateway MCP server](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway/badges/score.svg)](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway)

Cloudflare Workers + Node.js compatible **Model Context Protocol (MCP Streamable HTTP & Stdio) & REST API Gateway** with an **Interactive Developer Playground on `GET /`** (for browser visitors; JSON preserved for API/agent clients and `/?format=json`), **6 zero-friction free live previews**, **6 pay-per-call Base Mainnet USDC (`x402 v2`, `eip155:8453`) micro-APIs ($0.005–$0.04/call)**, and **7 MCP tools**.

- **Glama MCP Server Directory:** [glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway) (browse all 7 tools, inspect quality score, or test online with [Glama MCP Inspector](https://glama.ai/mcp/inspector))
- **Glama Remote Connector:** [glama.ai/mcp/connectors/io.github.webinstudio-plugins/x402-intelligence-gateway](https://glama.ai/mcp/connectors/io.github.webinstudio-plugins/x402-intelligence-gateway)
- **Live Production Gateway & Playground:** `https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev`
- **MCP Endpoint (Streamable HTTP):** `https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/mcp`
- **Local Stdio Bridge:** `node bin/mcp-stdio.mjs` (zero dependencies, Node 20+; Docker image included)
- **Product Catalog / Docs:** `https://webinstudio-plugins.github.io/webin-studio-products/`
- **Provider:** Webin Studio (`웹인스튜디오`, `145-65-00656`, `support@webinstudio.co.kr`)
- **Facilitator:** PayAI (`https://facilitator.payai.network`, `verify -> execute -> settle`)
- **Base Mainnet USDC `payTo`:** `0xbcb931f98f736bda1896644d34be817cdde63887`

## Try Live for Free (No Wallet or API Key Required)

```bash
# 1. Free capped live preview — Clean agent-ready Markdown (600 chars)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/url-to-markdown

# 2. Free capped live preview — example.com DNS/SPF/DMARC/HTTPS security audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/domain-security-audit

# 3. Free capped live preview — lodash@4.17.20 OSV.dev CVE & safe version brief
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/package-risk-brief

# 4. Free capped live preview — Top 3 live AI models + 2 OSV CVEs
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/ai-mcp-intel

# 5. Free capped live preview — Samsung (005930) snapshot + KOSPI close
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/kr-corporate-signals

# 6. Free capped live preview — GitHub pricing tiers
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/saas-pricing
```

Or connect via any MCP client (Claude Desktop, Cursor, Windsurf) and call the free read-only tool `webin_free_sample`:

```json
{
  "mcpServers": {
    "webin-studio-intel": {
      "type": "streamable-http",
      "url": "https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/mcp"
    }
  }
}
```

## Endpoints & Per-Call Pricing (USDC on Base)

| Tool / Endpoint | Price (USDC) | Atomic Units (6 dec) | Description |
| :--- | :---: | :---: | :--- |
| `GET /v1/preview/url-to-markdown` | Free | `0` | Live capped preview: clean agent-ready Markdown (600 chars, `Cache-Control: max-age=300`) |
| `GET /v1/preview/domain-security-audit` | Free | `0` | Live capped preview: `example.com` DNS/SPF/DMARC/HTTPS 0–100 security score |
| `GET /v1/preview/package-risk-brief` | Free | `0` | Live capped preview: `lodash@4.17.20` OSV.dev CVEs (max 2) & safe fixed version |
| `GET /v1/preview/ai-mcp-intel` | Free | `0` | Live capped preview: top 3 AI models + 2 OSV CVEs |
| `GET /v1/preview/kr-corporate-signals` | Free | `0` | Live capped preview: Samsung `005930` snapshot + KOSPI close |
| `GET /v1/preview/saas-pricing` | Free | `0` | Live capped preview: GitHub pricing tiers |
| MCP tool `webin_free_sample` (`POST /mcp`) | Free | `0` | Read-only live sample from any of the 6 datasets with zero payment required |
| `url_to_clean_markdown` (`POST/GET /v1/url-to-markdown`) | `$0.005` | `5000` | Strict SSRF-guarded URL to clean Markdown, metadata, token count & top links |
| `domain_dns_email_security_audit` (`POST/GET /v1/domain-security-audit`) | `$0.01` | `10000` | Cloudflare DoH DNS, SPF/DMARC, email provider detection, HTTPS headers, 0–100 score & copy-paste fixes |
| `package_osv_risk_brief` (`POST/GET /v1/package-risk-brief`) | `$0.01` | `10000` | Live OSV.dev CVE audit, npm/PyPI registry metadata, deprecation signals & minimum safe fixed version |
| `ai_model_mcp_security_intel` (`POST/GET /v1/ai-mcp-intel`) | `$0.02` | `20000` | Full 450+ live AI model prices/context, MCP Registry, HF trending & OSV.dev CVEs |
| `saas_pricing_changelog_monitor` (`POST/GET /v1/saas-pricing`) | `$0.03` | `30000` | Full SaaS pricing tiers, usage metrics, changelogs & JSON drift diffs |
| `kr_corporate_public_signals` (`POST/GET /v1/kr-corporate-signals`) | `$0.04` | `40000` | Full bilingual Korea corporate profiles, KRX disclosures, 4Y financials & KRX registry |
| `GET /.well-known/x402.json`, `/.well-known/mcp.json`, `/.well-known/agent.json`, `/llms.txt`, `/server.json`, `/openapi.json` | Free | `0` | Machine-readable x402, MCP Registry, A2A Agent Card & OpenAPI 3.1 discovery manifests |

## x402 v2 Payment Flow

1. Agent tests live data quality via `GET /v1/preview/*` or MCP tool `webin_free_sample` (free, HTTP `200`).
2. Agent calls any paid REST route (e.g. `POST /v1/url-to-markdown`, `GET /v1/domain-security-audit?domain=cloudflare.com`) or paid MCP `tools/call` without payment.
3. Gateway responds with `HTTP 402 Payment Required` and Base64-encoded `PAYMENT-REQUIRED` header specifying Base Mainnet (`eip155:8453`), USDC contract (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), exact atomic amount (`5000`–`40000`), and `payTo` wallet (`0xbcb931f98f736bda1896644d34be817cdde63887`).
4. Agent signs an EIP-3009 `transferWithAuthorization` payload and retries with `PAYMENT-SIGNATURE: <Base64 JSON>` (or MCP `params._meta["x402/payment"]`).
5. Gateway verifies via PayAI facilitator (`verify -> execute -> settle`), executes the live tool (failed upstreams or SSRF/validation rejections are never settled), settles on-chain, and returns `200 OK` with Base64-encoded `PAYMENT-RESPONSE` receipt header.

## Quick Local Run & Cloudflare Deploy

```bash
npm install
# Local dev server (port 8787)
X402_DEV_BYPASS_TOKEN=local-test-token npm run dev:node

# Production Cloudflare Workers deploy
npx wrangler deploy
```
