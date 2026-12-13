# Webin Studio x402 Paid MCP Intelligence Gateway

Cloudflare Workers + Node.js compatible **Model Context Protocol (MCP Streamable HTTP) & REST API Gateway** with **zero-friction free live previews** and **x402 v2 (USDC on Base, `eip155:8453`)** micro-payments.

- **Live Production Gateway:** `https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev`
- **MCP Endpoint (Streamable HTTP):** `https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/mcp`
- **Product Catalog / Docs:** `https://webinstudio-plugins.github.io/webin-studio-products/`
- **Provider:** Webin Studio (`웹인스튜디오`, `145-65-00656`, `support@webinstudio.co.kr`)
- **Base Mainnet USDC `payTo`:** `0xbcb931f98f736bda1896644d34be817cdde63887`

## Try Live for Free (No Wallet or API Key Required)

```bash
# 1. Free capped live preview — Top 3 live AI models + 2 OSV CVEs
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/ai-mcp-intel

# 2. Free capped live preview — Samsung (005930) snapshot + KOSPI close
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/kr-corporate-signals

# 3. Free capped live preview — GitHub pricing tiers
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
| `GET /v1/preview/ai-mcp-intel` | Free | `0` | Live capped preview: top 3 AI models + 2 OSV CVEs (`Cache-Control: max-age=300`) |
| `GET /v1/preview/kr-corporate-signals` | Free | `0` | Live capped preview: Samsung `005930` snapshot + KOSPI close (`Cache-Control: max-age=300`) |
| `GET /v1/preview/saas-pricing` | Free | `0` | Live capped preview: GitHub pricing tiers (`Cache-Control: max-age=300`) |
| MCP tool `webin_free_sample` (`POST /mcp`) | Free | `0` | Read-only live sample from any of the 3 datasets with zero payment required |
| `saas_pricing_changelog_monitor` (`POST /v1/saas-pricing`) | `$0.03` | `30000` | Full SaaS pricing tiers, usage metrics, changelogs & JSON drift diffs |
| `kr_corporate_public_signals` (`POST /v1/kr-corporate-signals`) | `$0.04` | `40000` | Full bilingual Korea corporate profiles, KRX disclosures, 4Y financials & KRX registry |
| `ai_model_mcp_security_intel` (`POST /v1/ai-mcp-intel`) | `$0.02` | `20000` | Full 450+ live AI model prices/context, MCP Registry, HF trending & OSV.dev CVEs |
| `GET /.well-known/x402.json`, `/.well-known/mcp.json`, `/server.json`, `/openapi.json` | Free | `0` | Machine-readable x402, MCP Registry & OpenAPI 3.1 discovery manifests |

## x402 v2 Payment Flow

1. Agent tests live data quality via `GET /v1/preview/*` or MCP tool `webin_free_sample` (free, HTTP `200`).
2. Agent calls `POST /v1/ai-mcp-intel` (or any full paid MCP `tools/call`) without payment.
3. Gateway responds with `HTTP 402 Payment Required` and Base64-encoded `PAYMENT-REQUIRED` header specifying Base Mainnet (`eip155:8453`), USDC contract (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), exact atomic amount, and `payTo` wallet (`0xbcb931f98f736bda1896644d34be817cdde63887`).
4. Agent signs an EIP-3009 `transferWithAuthorization` payload and retries with `PAYMENT-SIGNATURE: <Base64 JSON>` (or MCP `params._meta["x402/payment"]`).
5. Gateway validates and settles via x402 facilitator, executes the live intelligence extractor, and returns `200 OK` with Base64-encoded `PAYMENT-RESPONSE` receipt header.

## Quick Local Run & Cloudflare Deploy

```bash
npm install
# Local dev server (port 8787)
X402_DEV_BYPASS_TOKEN=local-test-token npm run dev:node

# Production Cloudflare Workers deploy
npx wrangler deploy
```
