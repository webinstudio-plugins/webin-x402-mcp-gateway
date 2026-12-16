# Webin Studio x402 Paid MCP Intelligence Gateway (`v2.9.0` · 122-API Ecosystem)

[![webinstudio-plugins/webin-x402-mcp-gateway MCP server](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway/badges/score.svg)](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway)

Cloudflare Workers + Node.js compatible **Model Context Protocol (MCP Streamable HTTP & Stdio) & REST API Gateway** with an **Interactive 46-Card Developer Playground on `GET /`** (`46` paid Base Mainnet USDC endpoints + `46` free live previews — anchoring our **13-gateway, 122-API edge suite**, including standalone **#6 SEC EDGAR `v1.1.0`** at [`webinstudio-sec-edgar-api.thenthenthen.workers.dev`](https://webinstudio-sec-edgar-api.thenthenthen.workers.dev/) and **#15 Web ASM & SecurityHeaders Drop-In `v1.1.0`** at [`webinstudio-web-asm-techstack-api.thenthenthen.workers.dev`](https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev/)), full **Coinbase Bazaar Draft 2020-12 discovery compliance** (`extensions.bazaar.{info, schema}`, `/.well-known/x402`, `openapi.json` `x-payment-info`, registered on **x402scan & Zero.xyz**), **19 Grade-A MCP tools** on the core gateway, **28 MCP tools** on **MCPize (`v2.10.0`)**, and **20 tools** via **`uvx webin-mcp` (`v1.3.2` on PyPI)**.

### What's New (`v2.9.0` Core + `v1.1.0` SEC/SecurityHeaders Flagships + `webin-mcp v1.3.2`)
- **SEC EDGAR `v1.1.0` Flagship Routes (`webinstudio-sec-edgar-api`):**
  - `GET /v1/sec/13f-qoq-diff` — CUSIP-deduplicated Form 13F-HR QoQ institutional portfolio diff (D1-cached) for Berkshire (`0001067983`), 30 built-in hedge funds, or any 10-digit CIK.
  - `GET /v1/sec/form4-insider-buys-feed` (+ public Atom 1.0 XML `/v1/sec/form4-insider-buys.xml`) — Zero-noise C-suite & Director open-market Form 4 buys (Code `P` >= `$250k`, D1-cached).
- **Web ASM & SecurityHeaders.com Drop-In `v1.1.0` (`webinstudio-web-asm-techstack-api`):**
  - `GET /v1/security-headers-compat` — April 2026 SecurityHeaders.com sunset drop-in replacement (6 canonical headers + info-leak checks + copy-paste Nginx, Cloudflare Workers, Vercel & Next.js fixes).
  - `POST / GET /v1/security-headers-batch` — 20-URL CI/CD batch HTTP security headers audit with configurable `minGrade` gate (`ciPassed`).
- **Unified PyPI Bridge (`uvx webin-mcp` `v1.3.2`, 20 tools) & MCPize (`v2.10.0`, 28 tools):** Role-scoped `--suite devsecops` (`8` tools), `--suite fintech` (`8` tools), and `--suite all` (`20` tools) covering all **122 paid APIs across 13 edge gateways**.
- **`/v1/prediction-arb-live`** — Live Polymarket × Kalshi v2 orderbook-backed arbitrage scanner with Kalshi curved taker fees (`0.07 × P × (1 − P)`) and `$100` / `$1,000` clip VWAP net-edge bps.
- **4-Venue 235-Perp Carry (`/v1/crypto-funding-pulse`)** — Live cross-venue funding spreads across **Hyperliquid, OKX, dYdX & Bybit**.
- **Korea KRX v2 Suite (`/v1/kr/quote`, `/v1/kr/investor-flow`, `/v1/kr/financials`, `/v1/kr/ohlcv`)** — Bilingual EN/KO live quotes, 20D/60D Foreign & Institutional net flow (`수급`), annual/quarterly GAAP financials & daily OHLCV candlesticks across 2,700+ KOSPI/KOSDAQ equities.
- **Hardened `/v1/token-risk-verdict`** (Honeypot.is + GoPlus + RugCheck), fixed `/v1/structured-web-extract` & `/v1/saas-pricing` (`100%` 13/13 live buyer-query verified!).
- **14 Zero-Dependency Open-Source Starter Bots** (Python 3.9+ stdlib-only · zero signup):
  - [`webin-mcp-starter-kits`](https://github.com/webinstudio-plugins/webin-mcp-starter-kits) (incl. `webin-mcp` PyPI `v1.3.2` + 11 vertical bots)
  - [`sec-13f-insider-tracker`](https://github.com/webinstudio-plugins/sec-13f-insider-tracker) (`sec_tracker.py`)
  - [`krx-foreign-flow-screener`](https://github.com/webinstudio-plugins/krx-foreign-flow-screener) (`krx_screener.py`)
  - [`polymarket-kalshi-orderbook-arb`](https://github.com/webinstudio-plugins/polymarket-kalshi-orderbook-arb) (`arb_scanner.py`)

- **Glama MCP Server Directory:** [glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway) (19 Grade-A MCP tools — test online with [Glama MCP Inspector](https://glama.ai/mcp/inspector))
- **Glama Remote Connector:** [glama.ai/mcp/connectors/io.github.webinstudio-plugins/x402-intelligence-gateway](https://glama.ai/mcp/connectors/io.github.webinstudio-plugins/x402-intelligence-gateway)
- **Live Production Gateway & Playground:** `https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev`
- **Flagship Standalone SEC EDGAR API (`v1.1.0`):** `https://webinstudio-sec-edgar-api.thenthenthen.workers.dev`
- **Flagship Standalone Web ASM & SecurityHeaders API (`v1.1.0`):** `https://webinstudio-web-asm-techstack-api.thenthenthen.workers.dev`
- **Unified PyPI MCP Bridge (`v1.3.2`):** `uvx webin-mcp` (`io.github.webinstudio-plugins/webin-all-access-mcp@1.3.2`)
- **MCP Endpoint (Streamable HTTP):** `https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/mcp`
- **Local Stdio Bridge:** `node bin/mcp-stdio.mjs` (zero dependencies, Node 20+; Docker image included)
- **Product Catalog / Docs:** `https://webinstudio-plugins.github.io/webin-studio-products/`
- **Provider:** Webin Studio (`웹인스튜디오`, `145-65-00656`, `support@webinstudio.co.kr`)
- **Facilitator:** PayAI (`https://facilitator.payai.network`, `verify -> execute -> settle`, real on-chain Base Mainnet USDC settlements verified!)
- **Base Mainnet USDC `payTo`:** `0xbcb931f98f736bda1896644d34be817cdde63887`

## Subscribe via Credit Card (RapidAPI Hub 15+ Storefronts · Zyla · Polar `$19/mo` All-Access · MCPize `v2.10.0`) or Base USDC (`x402`)

Choose your preferred billing rail — **standard credit card** on RapidAPI Hub / Zyla / Polar / MCPize / API.market, or **zero-signup pay-per-call `x402` Base Mainnet USDC** (`13` Edge Gateways · **`122` paid APIs** · `122` free previews):

| Rail / Live Storefront | Pricing Plans | Live Playgrounds & Endpoints | Link |
| :--- | :---: | :--- | :--- |
| **★ RapidAPI Hub #6 (Flagship): SEC EDGAR Insider Trading, 13F QoQ Diff & GAAP (`v1.1.0`)** | `$0 / $29 / $79 / $199` | Standalone SEC EDGAR Form 4 XML + C-suite `$250k+` Code P feed, 30-manager/any-CIK 13F QoQ diffs, XBRL GAAP & 4,400+ screener · [CLI Bot](https://github.com/webinstudio-plugins/sec-13f-insider-tracker) | [**Subscribe on RapidAPI →**](https://rapidapi.com/webinstudio-plugins-webinstudio-plugins-default/api/sec-edgar-insider-trading-13f-gaap-financials) |
| **★ RapidAPI Hub #15 (Flagship): Website Tech Stack & SecurityHeaders Drop-In (`v1.1.0`)** | `$0 / $29 / $79 / $199` | SecurityHeaders.com drop-in (`/v1/security-headers-compat`), 20-URL CI/CD batch gate (`/v1/security-headers-batch`), 101-tech fingerprinter, CT subdomains & AI crawler policy | [**Subscribe on RapidAPI →**](https://rapidapi.com/webinstudio-plugins/api/website-tech-stack-security-headers-ct-subdomains-api) |
| **RapidAPI Hub #1: Prediction Market Arbitrage & Perp Funding** | `$0 / $19 / $79 / $199` | `/v1/prediction-arb-live` orderbook VWAP net-edge + 4-venue 235-perp funding · [Live Radar](https://webinstudio-plugins.github.io/webin-studio-products/arbitrage.html) · [CLI Bot](https://github.com/webinstudio-plugins/polymarket-kalshi-orderbook-arb) | [**Subscribe on RapidAPI →**](https://rapidapi.com/webinstudioplugins/api/prediction-market-arbitrage-perp-funding) |
| **RapidAPI Hub #2: Korea KRX KOSCOM & Asia Financial Intel** | `$0 / $29 / $99 / $249` | `/v1/kr/investor-flow` (20D/60D Foreign & Inst 수급), `/v1/kr/quote`, `/v1/kr/financials`, `/v1/kr/ohlcv` · [CLI Bot](https://github.com/webinstudio-plugins/krx-foreign-flow-screener) | [**Subscribe on RapidAPI →**](https://rapidapi.com/webinstudioplugins/api/korea-krx-koscom-asia-financial-intel) |
| **RapidAPI Hub #3: AI Agent Security & Prompt Firewall** | `$0 / $15 / $49 / $149` | `<2ms` prompt injection, `U+E0000` Unicode tag decoder, 38+ secret/PII DLP, SSRF, SQL, JWT, MCP & ReDoS · [Live Firewall Playground](https://webinstudio-plugins.github.io/webin-studio-products/guardrail.html) | [**Subscribe on RapidAPI →**](https://rapidapi.com/webinstudioplugins/api/ai-agent-security-prompt-firewall) |
| **RapidAPI Hub #4: DeFi Token Risk & Multi-Chain RPC Intel** | `$0 / $19 / $59 / $149` | Honeypot.is + GoPlus + RugCheck verdicts, DefiLlama yields, Base/ETH/Arb/Solana RPC, ENS/Basenames & tx decode | [**Subscribe on RapidAPI →**](https://rapidapi.com/webinstudioplugins/api/defi-token-risk-multi-chain-rpc-intel) |
| **RapidAPI Hub #5: Agent Web Extractor, Email & Domain Intel** | `$0 / $9 / $29 / $79` | Schema-driven webpage JSON/prices/tables, batch Markdown, email MX/SPF/DMARC, RDAP WHOIS, IP/ASN & OSV CVE | [**Subscribe on RapidAPI →**](https://rapidapi.com/webinstudioplugins/api/agent-web-extractor-email-domain-intel) |
| **Polar.sh Direct All-Access Pro API Key (Card)** | **`$19/mo`** flat | 10,000 calls/mo across **ALL 13 gateways (122 paid APIs)** + `uvx webin-mcp` (`v1.3.2`, 20 tools) via `X-Webin-Api-Key` | [**Get $19/mo Pro Key →**](https://buy.polar.sh/polar_cl_97McTbxJFyqKeW2kDPBGeaOxA2OtVDEKLjIZ00KV52K) |
| **MCPize Managed MCP Storefront (`v2.10.0`, 28 Tools)** | **`$0 / $9 / $29 / $79/mo`** | 1-click Claude Desktop / Cursor / Windsurf install (Stripe Card + Base USDC), incl. SEC 13F QoQ Diff, Form 4 Buys & SecurityHeaders Compat/Batch | [**Install on MCPize →**](https://mcpize.com/mcp/webin-intelligence-security-suite) |
| **Zyla API Hub & API.market (`webinstudio`)** | Free & Pro tiers | Syndicated REST + Native MCP across Zyla listings + API.market seller store | [**View API.market Store →**](https://api.market/store/webinstudio) |
| **x402 v2 Direct Pay-Per-Call (Base Mainnet USDC · x402scan & Zero.xyz Live)** | **`$0.001–$0.04` / call** | Autonomous zero-account `HTTP 402` (`eip155:8453`) · [46-API Playground](https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/) | `POST /v1/*` or `POST /mcp` |

**Zero-Signup Interactive Browser Playgrounds:** [Live Polymarket × Kalshi Arb Radar (`arbitrage.html`)](https://webinstudio-plugins.github.io/webin-studio-products/arbitrage.html) · [Live `<2ms` LLM Guardrail Firewall (`guardrail.html`)](https://webinstudio-plugins.github.io/webin-studio-products/guardrail.html) · [100% Local AI Config & Secret Scanner (`scanner.html`)](https://webinstudio-plugins.github.io/webin-studio-products/scanner.html)

## Try Any of the 46 Live Previews for Free (No Wallet or API Key Required)

```bash
# NEW in v2.9.0 — Orderbook VWAP Arb & Korea KRX v2 (5 routes)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/prediction-arb-live
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/kr/quote
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/kr/investor-flow
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/kr/financials
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/kr/ohlcv

# Onchain & Market (12 routes — $0.001-$0.04 USDC)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/prediction-market-odds
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/defi-yield-tvl
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/solana-wallet-intel
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/ens-basename-resolve
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/evm-tx-receipt-decode
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/token-risk-verdict
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/evm-wallet-gas-intel
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/crypto-funding-pulse
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/crypto-news-digest
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/fx-stablecoin-rates
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/ai-mcp-intel
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/kr-corporate-signals

# Web & Data Enrichment (11 routes — $0.002-$0.03 USDC)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/structured-web-extract
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/web-batch-extract
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/tech-research-search
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/email-verify
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/weather-alerts
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/domain-whois-rdap
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/url-to-markdown
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/domain-security-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/robots-llms-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/http-headers-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/saas-pricing

# AI Security & Guardrails (10 routes)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/guardrail-batch
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/osv-vuln-lookup
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/ip-asn-threat-intel
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/prompt-injection-scan
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/pii-secret-redact
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/sql-safety-lint
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/jwt-inspect-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/url-safety-check
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/mcp-config-audit
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/regex-redos-audit

# Dev & Compliance (8 routes)
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/github-release-pulse
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/sec-ofac-compliance
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/json-repair-validate
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/cron-schedule-explain
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/markdown-table-to-json
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/github-repo-intel
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/package-risk-brief
curl https://webinstudio-x402-mcp-gateway.thenthenthen.workers.dev/v1/preview/dependency-manifest-audit
```

Or connect via any MCP client (Claude Desktop, Cursor, Windsurf) and call the free read-only tools `list_gateway_capabilities` (full 41-API pricing & schema catalog) and `webin_free_sample` (all 41 dataset slugs):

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

## All 46 Paid x402 Endpoints & 19 Grade-A MCP Tools (USDC on Base)

| Paid REST Route (`GET` & `POST`) | MCP Tool | Price (USDC) | Atomic Units | Description |
| :--- | :--- | :---: | :---: | :--- |
| `/v1/prediction-arb-live` | `webin_defi_prediction_intel` (`mode:"prediction_arb_live"`) | `$0.005` | `5000` | **New v2.9.0:** Live Polymarket × Kalshi v2 orderbook-backed arbitrage with Kalshi curved taker fees (`0.07×P×(1-P)`) & `$100/$1,000` clip VWAP net-edge bps |
| `/v1/kr/investor-flow` | `kr_corporate_public_signals` | `$0.005` | `5000` | **New v2.9.0:** Bilingual EN/KO Korea KRX daily Foreign, Institutional & Retail net flow (`수급`), 5D/20D cumulative flows, streaks & double-buy/sell signals |
| `/v1/kr/quote` | `kr_corporate_public_signals` | `$0.005` | `5000` | **New v2.9.0:** Live KOSPI/KOSDAQ KRW + USD quote, PER/PBR/EPS/BPS/dividend yield, foreign ownership % & analyst consensus target across 2,700+ equities |
| `/v1/kr/financials` | `kr_corporate_public_signals` | `$0.005` | `5000` | **New v2.9.0:** Bilingual Annual & Quarterly Korean GAAP financials (revenue, operating profit, net income, margins, ROE, debt ratio, EPS/BPS/DPS) |
| `/v1/kr/ohlcv` | `kr_corporate_public_signals` | `$0.003` | `3000` | **New v2.9.0:** Multi-day daily OHLCV candlesticks (up to 120 trading days) with live USD/KRW conversion & period stats |
| `/v1/structured-web-extract` | `webin_research_osv_infra_intel` (`mode:"structured_web_extract"`) | `$0.005` | `5000` | SSRF-guarded structured webpage JSON extractor: OpenGraph, JSON-LD, prices with currency/billing periods, typed HTML tables, headings, contacts & custom `fields[]` / `css:` selectors |
| `/v1/guardrail-batch` | `mcp_and_regex_security_audit` (`mode:"guardrail_batch"`) | `$0.01` | `10000` | `<2ms` atomic zero-network LLM Guardrail Middleware: Prompt Injection + Unicode Tag Decoder + PII/38+ Secret Redactor + inline/explicit URL SSRF + optional SQL Lint (`ALLOW`/`REDACT`/`BLOCK`) |
| `/v1/ens-basename-resolve` | `webin_defi_prediction_intel` (`mode:"ens_basename"`) | `$0.001` | `1000` | Forward & reverse resolution for `.eth` ENS names, `.base.eth` Basenames & `0x` addresses (incl. Base L2ReverseRegistrar) |
| `/v1/crypto-news-digest` | `realtime_market_onchain_intel` (`mode:"crypto_news"`) | `$0.001` | `1000` | Live deduplicated CoinTelegraph, CoinDesk & Google News RSS digest with bullish/bearish/neutral sentiment tagging |
| `/v1/solana-wallet-intel` | `webin_defi_prediction_intel` (`mode:"solana_wallet"`) | `$0.002` | `2000` | Live Solana Mainnet public RPC SOL balance, USDC/USDT & top SPL holdings, recent tx signatures & cluster epoch health |
| `/v1/osv-vuln-lookup` | `webin_research_osv_infra_intel` (`mode:"osv_vuln"`) | `$0.002` | `2000` | Live Google OSV.dev CVE/GHSA vulnerability lookup for `npm`, `PyPI`, `Go`, `crates.io` & `Maven` with severity & upgrade advice |
| `/v1/ip-asn-threat-intel` | `webin_research_osv_infra_intel` (`mode:"ip_asn_intel"`) | `$0.002` | `2000` | Live IPv4/IPv6 ASN, BGP prefix, RIR, geo, deterministic bogon/RFC1918 & cloud-hosting classification (RIPEstat + ipwho.is) |
| `/v1/evm-tx-receipt-decode` | `webin_defi_prediction_intel` (`mode:"evm_tx_decode"`) | `$0.002` | `2000` | Live Base/Ethereum/Arbitrum tx + receipt decoder: status, gas/L1 fee, 4-byte OpenChain selector & ERC-20/EIP-3009 logs |
| `/v1/github-release-pulse` | `webin_research_osv_infra_intel` (`mode:"github_releases"`) | `$0.002` | `2000` | Live GitHub release cadence, tags, asset downloads, prerelease & breaking-change/security signals with Atom feed fallback |
| `/v1/email-verify` | `live_web_verify_and_lookup` (`mode:"email_verify"`) | `$0.002` | `2000` | RFC 5322 syntax, 320+ disposable blocklist, role/typo detection & live Cloudflare DoH MX/SPF/DMARC deliverability score |
| `/v1/evm-wallet-gas-intel` | `realtime_market_onchain_intel` (`mode:"evm_gas"`) | `$0.002` | `2000` | Batched Base/Ethereum/Arbitrum JSON-RPC EIP-1559 gas oracle + optional wallet ETH/USDC balance, nonce & contract/proxy check |
| `/v1/weather-alerts` | `live_web_verify_and_lookup` (`mode:"weather_alerts"`) | `$0.002` | `2000` | Open-Meteo global geocoding + 7-day forecast + live NOAA/NWS active severe weather alerts for US coordinates |
| `/v1/fx-stablecoin-rates` | `realtime_market_onchain_intel` (`mode:"fx_stablecoin"`) | `$0.002` | `2000` | Live 160+ fiat FX rates (Open ER-API / Frankfurter) + DefiLlama USD stablecoin peg deviation check in bps |
| `/v1/url-to-markdown` | `url_to_clean_markdown` | `$0.002` | `2000` | SSRF-guarded live public URL to clean agent-ready Markdown, metadata, token estimate & top links |
| `/v1/defi-yield-tvl` | `webin_defi_prediction_intel` (`mode:"defi_yield"`) | `$0.003` | `3000` | Live DefiLlama risk-filtered DeFi yields & protocol TVL by chain, protocol, `stablecoinOnly` & `minTvl` with IL risk tier |
| `/v1/tech-research-search` | `webin_research_osv_infra_intel` (`mode:"tech_research"`) | `$0.003` | `3000` | Keyless multi-source research meta-search combining Hacker News Algolia, arXiv (HF/CrossRef fallback) & Wikipedia |
| `/v1/crypto-funding-pulse` | `realtime_market_onchain_intel` (`mode:"funding_pulse"`) | `$0.003` | `3000` | Hyperliquid + OKX perpetual funding rates, cross-venue APR arb spread & Alternative.me Crypto Fear & Greed Index |
| `/v1/web-batch-extract` | `webin_research_osv_infra_intel` (`mode:"web_batch_extract"`) | `$0.005` | `5000` | SSRF-safe parallel extraction of 1–5 public URLs into clean agent-ready Markdown, metadata, links & JSON-LD (4x cheaper) |
| `/v1/prediction-market-odds` | `webin_defi_prediction_intel` (`mode:"prediction_odds"`) | `$0.005` | `5000` | Live cross-market consensus probability, spread, volume & liquidity across Polymarket Gamma, Kalshi v2 & Manifold |
| `/v1/token-risk-verdict` | `realtime_market_onchain_intel` (`mode:"token_risk"`) | `$0.005` | `5000` | Live Base/ETH/BSC/Arb/Solana token risk verdict combining DexScreener liquidity/FDV + GoPlus honeypot/tax audit (`0–100`) |
| `/v1/domain-whois-rdap` | `live_web_verify_and_lookup` (`mode:"domain_rdap"`) | `$0.005` | `5000` | Authoritative IANA/TLD RDAP WHOIS + Cloudflare DoH NS/A/AAAA: registrar, creation/expiry dates, domain age & availability |
| `/v1/sec-ofac-compliance` | `live_web_verify_and_lookup` (`mode:"sec_ofac"`) | `$0.005` | `5000` | Live SEC EDGAR EFTS corporate filings & enforcement search + OFAC SDN crypto-wallet & sanctioned-entity compliance screening |
| `/v1/domain-security-audit` | `domain_dns_email_security_audit` | `$0.005` | `5000` | Cloudflare DoH DNS (A/AAAA/MX/TXT/CAA/DNSSEC), SPF/DMARC validation, email provider detection, HTTPS headers & 0–100 score |
| `/v1/prompt-injection-scan` | `prompt_injection_unicode_firewall` | `$0.005` | `5000` | `<1ms` BiDi, zero-width & Unicode Tag Block ASCII decoder, prompt overrides, shell exfil, masked secrets & sandbox bypass flags |
| `/v1/pii-secret-redact` | `pii_secret_redactor` | `$0.005` | `5000` | `<1ms` Detects & redacts 38+ API keys (OpenAI, Anthropic, AWS, GitHub, Stripe, Slack, Google, PEM, JWT), Luhn credit cards, emails, phones, US SSN & Korean RRN |
| `/v1/sql-safety-lint` | `sql_and_jwt_security_guard` (`mode:"sql"`) | `$0.005` | `5000` | `<1ms` Read-only SQL firewall for Text-to-SQL agents blocking stacked queries (`;`), DDL/DML writes, `INTO OUTFILE`, executable comments & tautologies |
| `/v1/jwt-inspect-audit` | `sql_and_jwt_security_guard` (`mode:"jwt"`) | `$0.005` | `5000` | `<1ms` Offline Base64URL JWT header/payload decoder & security auditor (`alg=none`, clocks, `kid` traversal/SQLi, `jku`/`x5u` SSRF & sensitive payload leaks) |
| `/v1/url-safety-check` | `url_phishing_ssrf_safety_check` | `$0.005` | `5000` | `<1ms` Static SSRF & phishing check: private/metadata IPs, hex/octal/decimal IP obfuscation, dangerous schemes, `@` spoofing, IDN homographs & open redirects |
| `/v1/json-repair-validate` | `llm_json_repair_and_validate` | `$0.005` | `5000` | `<1ms` Deterministic LLM broken-JSON repair (fences, comments, trailing commas, single quotes, Python `True`/`False`/`None`, unclosed braces) + `requiredKeys` |
| `/v1/cron-schedule-explain` | *(REST + `webin_free_sample`)* | `$0.005` | `5000` | `<1ms` 5-field cron & macro validator, English schedule description, next 10 UTC ISO firing runs, min interval minutes & high-frequency trap warnings |
| `/v1/markdown-table-to-json` | *(REST + `webin_free_sample`)* | `$0.005` | `5000` | `<1ms` Extracts all GFM Markdown tables (typed JSON numbers/booleans/nulls) & fenced code blocks with nearest section headings |
| `/v1/mcp-config-audit` | `mcp_and_regex_security_audit` (`mode:"mcp_config"`) | `$0.01` | `10000` | `<1ms` Remote Webin MCP Guard: audits `mcp.json`, `AGENTS.md` or `.cursorrules` for 38+ secrets, Unicode backdoors, approval bypasses & monthly LLM token cost |
| `/v1/regex-redos-audit` | `mcp_and_regex_security_audit` (`mode:"regex_redos"`) | `$0.01` | `10000` | `<1ms` Static ReDoS AST analyzer detecting nested quantifiers, overlapping alternations, dot-star overlap + concrete linear rewrite hint |
| `/v1/dependency-manifest-audit` | `mcp_and_regex_security_audit` (`mode:"dependencies"`) | `$0.01` | `10000` | `<1ms` Static `package.json` / `requirements.txt` auditor: unpinned wildcards, `git+http://`, risky `postinstall` hooks, copyleft licenses & top-100 typosquatting |
| `/v1/robots-llms-audit` | *(REST + `webin_free_sample`)* | `$0.01` | `10000` | SSRF-guarded live edge fetch of `robots.txt`, `llms.txt` & `sitemap.xml` evaluating AI crawler policies (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `CCBot`, etc.) |
| `/v1/http-headers-audit` | *(REST + `webin_free_sample`)* | `$0.01` | `10000` | SSRF-guarded live edge HTTP/HTTPS security header grader (`A+`–`F`): HSTS, CSP, XCTO, XFO, Referrer, Permissions, CORS wildcard+creds & Server disclosure |
| `/v1/github-repo-intel` | `github_repo_due_diligence` | `$0.01` | `10000` | Strict `owner/repo` live GitHub metadata, latest release, 30d activity health signals & security notes (~1.5 KB JSON) |
| `/v1/package-risk-brief` | `package_osv_risk_brief` | `$0.01` | `10000` | Single-package OSV.dev CVE audit, npm/PyPI registry metadata, deprecation signals & minimum safe fixed version |
| `/v1/ai-mcp-intel` | `ai_model_mcp_security_intel` | `$0.02` | `20000` | Macro 450+ AI model pricing/release benchmarks, Official MCP Registry, HF trending & ecosystem-wide MCP OSV advisories |
| `/v1/saas-pricing` | `saas_pricing_changelog_monitor` | `$0.03` | `30000` | Full SaaS pricing tiers, usage metrics, changelogs & SHA-256 JSON drift diffs |
| `/v1/kr-corporate-signals` | `kr_corporate_public_signals` | `$0.04` | `40000` | Bilingual EN/KO Korea corporate profiles, KRX disclosures, 4Y financials, KRX directory search & OpenDART/KOSPI signals |

Plus 2 FREE MCP tools (`list_gateway_capabilities` & `webin_free_sample`), 41 FREE REST preview routes (`/v1/preview/*`), and free discovery manifests (`/.well-known/x402`, `/.well-known/x402.json`, `/.well-known/mcp.json`, `/.well-known/agent.json`, `/llms.txt`, `/server.json`, `/openapi.json`).

## x402 v2 Payment & Bazaar Discovery Flow

1. Crawlers & agents discover all 41 endpoints via `GET /.well-known/x402` (v1 flat resource array), `GET /openapi.json` (`x-payment-info` + `info.x-guidance`), `GET /.well-known/x402.json`, or free MCP tool `list_gateway_capabilities`.
2. Agents test live output via `GET /v1/preview/*` or MCP tool `webin_free_sample` (free, HTTP `200`).
3. Calling any of the 41 paid REST routes or 17 paid MCP tools without payment returns `HTTP 402 Payment Required` with Base64-encoded `PAYMENT-REQUIRED` containing branded `resource.{serviceName, tags, iconUrl}`, Base Mainnet (`eip155:8453`) USDC terms (`1000`–`40000` atomic units), and Coinbase Bazaar Draft 2020-12 `extensions.bazaar.{info, schema}`.
4. Agent signs an EIP-3009 `transferWithAuthorization` payload and retries with `PAYMENT-SIGNATURE: <Base64 JSON>` (or MCP `params._meta["x402/payment"]`).
5. Gateway verifies via facilitator (`verify -> execute -> settle`, preserving `paymentPayload.resource` and `extensions`), executes the live tool (invalid inputs or SSRF rejections return HTTP `400` and are never settled), settles on-chain, and returns `200 OK` with Base64-encoded `PAYMENT-RESPONSE` receipt header.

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
