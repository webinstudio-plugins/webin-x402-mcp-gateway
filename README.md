# Webin Studio x402 Paid MCP Intelligence Gateway (`v2.3.1`)

[![webinstudio-plugins/webin-x402-mcp-gateway MCP server](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway/badges/score.svg)](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway)

Cloudflare Workers + Node.js compatible **Model Context Protocol (MCP Streamable HTTP & Stdio) & REST API Gateway** with an **Interactive 10-Card Developer Playground on `GET /`** (for browser visitors; JSON preserved for API/agent clients and `/?format=json`), **10 free previews**, **10 paid Base Mainnet USDC endpoints (`x402 v2`, `eip155:8453`, $0.005–$0.04/call)**, and **12 MCP tools** (2 free discovery/preview tools: `list_gateway_capabilities` and `webin_free_sample`, plus 10 paid tools and concise `initialize.instructions`).

- **Glama MCP Server Directory:** [glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway) (browse all 12 tools, inspect quality score, or test online with [Glama MCP Inspector](https://glama.ai/mcp/inspector))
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
# 1. Free deterministic preview — Prompt Injection, Unicode Tag Block decoder & BiDi firewall (<1ms, zero network calls)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/prompt-injection-scan

# 2. Free deterministic preview — URL Phishing, SSRF, Hex/Octal IP & Authority Spoofing Guard (<1ms, zero network calls)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/url-safety-check

# 3. Free deterministic preview — Broken LLM JSON Repair & requiredKeys Schema Validator (<1ms, zero external calls)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/json-repair-validate

# 4. Free capped live preview — Clean agent-ready Markdown (600 chars)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/url-to-markdown

# 5. Free live preview — GitHub Repo Due Diligence & health/security signals
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/github-repo-intel

# 6. Free capped live preview — example.com DNS/SPF/DMARC/HTTPS security audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/domain-security-audit

# 7. Free capped live preview — lodash@4.17.20 OSV.dev CVE & safe version brief
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/package-risk-brief

# 8. Free capped live preview — Top 3 live AI models + 2 OSV CVEs
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/ai-mcp-intel

# 9. Free capped live preview — GitHub pricing tiers
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/saas-pricing

# 10. Free capped live preview — Samsung (005930) snapshot + KOSPI close
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/kr-corporate-signals
```

Or connect via any MCP client (Claude Desktop, Cursor, Windsurf) and call the free read-only tools `list_gateway_capabilities` (full 10-API pricing & schema catalog) and `webin_free_sample`:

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
| MCP tool `list_gateway_capabilities` (`POST /mcp`) | Free | `0` | Structured discovery catalog of all 10 paid Base Mainnet USDC endpoints (`$0.005–$0.04`), free preview URLs & JSON input schemas |
| MCP tool `webin_free_sample` (`POST /mcp`) | Free | `0` | Capped free preview sample of one dataset (`10` slugs) with zero wallet/payment required before calling paid tools |
| `GET /v1/preview/prompt-injection-scan` | Free | `0` | Deterministic `<1ms` firewall preview on built-in trojan `AGENTS.md` sample or first 500 chars of `?text=` |
| `GET /v1/preview/url-safety-check` | Free | `0` | Deterministic `<1ms` URL phishing & SSRF check preview on built-in suspicious URL or `?url=` (up to 512 chars) |
| `GET/POST /v1/preview/json-repair-validate` | Free | `0` | Deterministic `<1ms` LLM JSON repair & validator preview on built-in broken sample or `?raw=` / JSON body (up to 1,000 chars) |
| `GET /v1/preview/url-to-markdown` | Free | `0` | Live capped preview: clean agent-ready Markdown (600 chars, `Cache-Control: max-age=300`) |
| `GET /v1/preview/github-repo-intel` | Free | `0` | Live preview: `webinstudio-plugins/webin-x402-mcp-gateway` due diligence (or summary metadata for `?repo=owner/repo`) |
| `GET /v1/preview/domain-security-audit` | Free | `0` | Live capped preview: `example.com` DNS/SPF/DMARC/HTTPS 0–100 security score |
| `GET /v1/preview/package-risk-brief` | Free | `0` | Live capped preview: `lodash@4.17.20` OSV.dev CVEs (max 2) & safe fixed version |
| `GET /v1/preview/ai-mcp-intel` | Free | `0` | Live capped preview: top 3 AI models + 2 OSV CVEs |
| `GET /v1/preview/saas-pricing` | Free | `0` | Live capped preview: GitHub pricing tiers |
| `GET /v1/preview/kr-corporate-signals` | Free | `0` | Live capped preview: Samsung `005930` snapshot + KOSPI close |
| `prompt_injection_unicode_firewall` (`POST/GET /v1/prompt-injection-scan`) | `$0.005` | `5000` | `<1ms` pure edge-CPU firewall (up to 200 KB POST / 8 KB GET): BiDi, zero-width & Unicode Tag Block ASCII decoder, prompt overrides, shell exfil, masked secrets & sandbox bypass flags |
| `url_phishing_ssrf_safety_check` (`POST/GET /v1/url-safety-check`) | `$0.005` | `5000` | `<1ms` pure edge-CPU URL firewall (zero network SSRF): private/loopback/metadata IPs, hex/octal/decimal IP obfuscation, dangerous schemes (`javascript:`, `data:`, `file:`, `gopher:`, `dict:`), `@` spoofing, Punycode/IDN homographs, credential query params & open redirects |
| `llm_json_repair_and_validate` (`POST/GET /v1/json-repair-validate`) | `$0.005` | `5000` | `<1ms` pure edge-CPU LLM JSON repairer (up to 200 KB POST / 8 KB GET): strips markdown fences & comments safely, fixes trailing commas, single quotes, unquoted keys, Python `True`/`False`/`None`, balances unclosed brackets & checks `requiredKeys` |
| `url_to_clean_markdown` (`POST/GET /v1/url-to-markdown`) | `$0.005` | `5000` | Strict SSRF-guarded URL to clean Markdown, metadata, token count & top links |
| `github_repo_due_diligence` (`POST/GET /v1/github-repo-intel`) | `$0.01` | `10000` | Strict `owner/repo` live GitHub metadata, latest release, 30d activity health signals & security notes (~1.5 KB JSON) |
| `domain_dns_email_security_audit` (`POST/GET /v1/domain-security-audit`) | `$0.01` | `10000` | Cloudflare DoH DNS, SPF/DMARC, email provider detection, HTTPS headers, 0–100 score & copy-paste fixes |
| `package_osv_risk_brief` (`POST/GET /v1/package-risk-brief`) | `$0.01` | `10000` | Single-package OSV.dev CVE audit, npm/PyPI registry metadata, deprecation signals & minimum safe fixed version |
| `ai_model_mcp_security_intel` (`POST/GET /v1/ai-mcp-intel`) | `$0.02` | `20000` | Macro 450+ AI model pricing/release benchmarks, Official MCP Registry, HF trending & ecosystem-wide MCP OSV advisories |
| `saas_pricing_changelog_monitor` (`POST/GET /v1/saas-pricing`) | `$0.03` | `30000` | Full SaaS pricing tiers, usage metrics, changelogs & JSON drift diffs |
| `kr_corporate_public_signals` (`POST/GET /v1/kr-corporate-signals`) | `$0.04` | `40000` | Full bilingual Korea corporate profiles, KRX disclosures, 4Y financials, KRX directory search & OpenDART/KOSPI signals |
| `GET /.well-known/x402.json`, `/.well-known/mcp.json`, `/.well-known/agent.json`, `/llms.txt`, `/server.json`, `/openapi.json` | Free | `0` | Machine-readable x402, MCP Registry, A2A Agent Card & OpenAPI 3.1 discovery manifests |

## x402 v2 Payment Flow

1. Agent inspects all capabilities & schemas via `list_gateway_capabilities` and tests live output via `GET /v1/preview/*` or MCP tool `webin_free_sample` (free, HTTP `200`).
2. Agent calls any paid REST route (e.g. `POST /v1/url-safety-check`, `POST /v1/json-repair-validate`, `POST /v1/url-to-markdown`) or paid MCP `tools/call` without payment.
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
