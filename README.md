# Webin Studio x402 Paid MCP Intelligence Gateway (`v2.4.0`)

[![webinstudio-plugins/webin-x402-mcp-gateway MCP server](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway/badges/score.svg)](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway)

Cloudflare Workers + Node.js compatible **Model Context Protocol (MCP Streamable HTTP & Stdio) & REST API Gateway** with an **Interactive 20-Card Developer Playground on `GET /`** (with category filter tabs: `All (20)`, `AI Security & Guardrails`, `Agent Utilities`, `Web & Market Intel`; JSON preserved for API/agent clients and `/?format=json`), **20 free live previews**, **20 paid Base Mainnet USDC endpoints (`x402 v2`, `eip155:8453`, $0.005–$0.04/call)**, and **15 Grade-A MCP tools** (2 free discovery/preview tools: `list_gateway_capabilities` and `webin_free_sample`, plus 13 paid tools and concise `initialize.instructions`).

- **Glama MCP Server Directory:** [glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway) (15 Grade-A MCP tools — test online with [Glama MCP Inspector](https://glama.ai/mcp/inspector))
- **Glama Remote Connector:** [glama.ai/mcp/connectors/io.github.webinstudio-plugins/x402-intelligence-gateway](https://glama.ai/mcp/connectors/io.github.webinstudio-plugins/x402-intelligence-gateway)
- **Live Production Gateway & Playground:** `https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev`
- **MCP Endpoint (Streamable HTTP):** `https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/mcp`
- **Local Stdio Bridge:** `node bin/mcp-stdio.mjs` (zero dependencies, Node 20+; Docker image included)
- **Product Catalog / Docs:** `https://webinstudio-plugins.github.io/webin-studio-products/`
- **Provider:** Webin Studio (`웹인스튜디오`, `145-65-00656`, `support@webinstudio.co.kr`)
- **Facilitator:** PayAI (`https://facilitator.payai.network`, `verify -> execute -> settle`, real on-chain Base Mainnet USDC settlements verified!)
- **Base Mainnet USDC `payTo`:** `0xbcb931f98f736bda1896644d34be817cdde63887`

## Try Any of the 20 Live Previews for Free (No Wallet or API Key Required)

```bash
# AI Security & Guardrails (<1ms pure edge CPU + live OSV)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/prompt-injection-scan
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/pii-secret-redact
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/sql-safety-lint
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/jwt-inspect-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/url-safety-check
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/mcp-config-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/regex-redos-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/dependency-manifest-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/package-risk-brief

# Agent Utilities
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/json-repair-validate
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/cron-schedule-explain
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/markdown-table-to-json
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/url-to-markdown
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/robots-llms-audit

# Web & Market Intelligence
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/http-headers-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/domain-security-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/github-repo-intel
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/ai-mcp-intel
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/saas-pricing
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/kr-corporate-signals
```

Or connect via any MCP client (Claude Desktop, Cursor, Windsurf) and call the free read-only tools `list_gateway_capabilities` (full 20-API pricing & schema catalog) and `webin_free_sample` (all 20 dataset slugs):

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

## All 20 Paid x402 Endpoints & 15 Grade-A MCP Tools (USDC on Base)

| Paid REST Route (`POST` & `GET`) | MCP Tool | Price (USDC) | Atomic Units | Description |
| :--- | :--- | :---: | :---: | :--- |
| `/v1/prompt-injection-scan` | `prompt_injection_unicode_firewall` | `$0.005` | `5000` | `<1ms` BiDi, zero-width & Unicode Tag Block ASCII decoder, prompt overrides, shell exfil, masked secrets & sandbox bypass flags |
| `/v1/pii-secret-redact` | `pii_secret_redactor` | `$0.005` | `5000` | `<1ms` Detects & redacts 38+ API keys (OpenAI, Anthropic, AWS, GitHub, Stripe, Slack, Google, PEM, JWT), Luhn credit cards, emails, phones, US SSN & Korean RRN |
| `/v1/sql-safety-lint` | `sql_and_jwt_security_guard` (`mode:"sql"`) | `$0.005` | `5000` | `<1ms` Read-only SQL firewall for Text-to-SQL agents blocking stacked queries (`;`), DDL/DML writes, `INTO OUTFILE`, executable comments & tautologies |
| `/v1/jwt-inspect-audit` | `sql_and_jwt_security_guard` (`mode:"jwt"`) | `$0.005` | `5000` | `<1ms` Offline Base64URL JWT header/payload decoder & security auditor (`alg=none`, clocks, `kid` traversal/SQLi, `jku`/`x5u` SSRF & sensitive payload leaks) |
| `/v1/url-safety-check` | `url_phishing_ssrf_safety_check` | `$0.005` | `5000` | `<1ms` Static SSRF & phishing check: private/metadata IPs, hex/octal/decimal IP obfuscation, dangerous schemes, `@` spoofing, IDN homographs & open redirects |
| `/v1/json-repair-validate` | `llm_json_repair_and_validate` | `$0.005` | `5000` | `<1ms` Deterministic LLM broken-JSON repair (fences, comments, trailing commas, single quotes, Python `True`/`False`/`None`, unclosed braces) + `requiredKeys` |
| `/v1/cron-schedule-explain` | *(REST + `webin_free_sample`)* | `$0.005` | `5000` | `<1ms` 5-field cron & macro validator, English schedule description, next 10 UTC ISO firing runs, min interval minutes & high-frequency trap warnings |
| `/v1/markdown-table-to-json` | *(REST + `webin_free_sample`)* | `$0.005` | `5000` | `<1ms` Extracts all GFM Markdown tables (typed JSON numbers/booleans/nulls) & fenced code blocks with nearest section headings |
| `/v1/url-to-markdown` | `url_to_clean_markdown` | `$0.005` | `5000` | SSRF-guarded live public URL to clean agent-ready Markdown, metadata, token estimate & top links |
| `/v1/mcp-config-audit` | `mcp_and_regex_security_audit` (`mode:"mcp_config"`) | `$0.01` | `10000` | `<1ms` Remote Webin MCP Guard: audits `mcp.json`, `AGENTS.md` or `.cursorrules` for 38+ secrets, Unicode backdoors, approval bypasses & monthly LLM token cost |
| `/v1/regex-redos-audit` | `mcp_and_regex_security_audit` (`mode:"regex_redos"`) | `$0.01` | `10000` | `<1ms` Static ReDoS AST analyzer detecting nested quantifiers, overlapping alternations, dot-star overlap + concrete linear rewrite hint |
| `/v1/dependency-manifest-audit` | `mcp_and_regex_security_audit` (`mode:"dependencies"`) | `$0.01` | `10000` | `<1ms` Static `package.json` / `requirements.txt` auditor: unpinned wildcards, `git+http://`, risky `postinstall` hooks, copyleft licenses & top-100 typosquatting |
| `/v1/robots-llms-audit` | *(REST + `webin_free_sample`)* | `$0.01` | `10000` | SSRF-guarded live edge fetch of `robots.txt`, `llms.txt` & `sitemap.xml` evaluating AI crawler policies (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `CCBot`, etc.) |
| `/v1/http-headers-audit` | *(REST + `webin_free_sample`)* | `$0.01` | `10000` | SSRF-guarded live edge HTTP/HTTPS security header grader (`A+`–`F`): HSTS, CSP, XCTO, XFO, Referrer, Permissions, CORS wildcard+creds & Server disclosure |
| `/v1/github-repo-intel` | `github_repo_due_diligence` | `$0.01` | `10000` | Strict `owner/repo` live GitHub metadata, latest release, 30d activity health signals & security notes (~1.5 KB JSON) |
| `/v1/domain-security-audit` | `domain_dns_email_security_audit` | `$0.01` | `10000` | Cloudflare DoH DNS (A/AAAA/MX/TXT/CAA/DNSSEC), SPF/DMARC validation, email provider detection, HTTPS headers & 0–100 score |
| `/v1/package-risk-brief` | `package_osv_risk_brief` | `$0.01` | `10000` | Single-package OSV.dev CVE audit, npm/PyPI registry metadata, deprecation signals & minimum safe fixed version |
| `/v1/ai-mcp-intel` | `ai_model_mcp_security_intel` | `$0.02` | `20000` | Macro 450+ AI model pricing/release benchmarks, Official MCP Registry, HF trending & ecosystem-wide MCP OSV advisories |
| `/v1/saas-pricing` | `saas_pricing_changelog_monitor` | `$0.03` | `30000` | Full SaaS pricing tiers, usage metrics, changelogs & SHA-256 JSON drift diffs |
| `/v1/kr-corporate-signals` | `kr_corporate_public_signals` | `$0.04` | `40000` | Bilingual EN/KO Korea corporate profiles, KRX disclosures, 4Y financials, KRX directory search & OpenDART/KOSPI signals |

Plus 2 FREE MCP tools (`list_gateway_capabilities` & `webin_free_sample`), 20 FREE REST preview routes (`/v1/preview/*`), and free discovery manifests (`/.well-known/x402.json`, `/.well-known/mcp.json`, `/.well-known/agent.json`, `/llms.txt`, `/server.json`, `/openapi.json`).

## x402 v2 Payment Flow

1. Agent inspects all 20 capabilities & schemas via `list_gateway_capabilities` and tests live output via `GET /v1/preview/*` or MCP tool `webin_free_sample` (free, HTTP `200`).
2. Agent calls any of the 20 paid REST routes or 13 paid MCP tools without payment.
3. Gateway responds with `HTTP 402 Payment Required` and Base64-encoded `PAYMENT-REQUIRED` header specifying Base Mainnet (`eip155:8453`), USDC contract (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), exact atomic amount (`5000`–`40000`), and `payTo` wallet (`0xbcb931f98f736bda1896644d34be817cdde63887`).
4. Agent signs an EIP-3009 `transferWithAuthorization` payload and retries with `PAYMENT-SIGNATURE: <Base64 JSON>` (or MCP `params._meta["x402/payment"]`).
5. Gateway verifies via PayAI facilitator (`verify -> execute -> settle`), executes the live tool (invalid inputs or SSRF rejections return HTTP `400` and are never settled), settles on-chain, and returns `200 OK` with Base64-encoded `PAYMENT-RESPONSE` receipt header.

## Quick Local Run & Cloudflare Deploy

```bash
npm install
# Local dev server (port 8787)
X402_DEV_BYPASS_TOKEN=local-test-token npm run dev:node

# Run full unit test suite
npm test

# Production Cloudflare Workers deploy
npx wrangler deploy
```
