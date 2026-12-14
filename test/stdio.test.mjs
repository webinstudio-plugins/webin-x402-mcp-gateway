import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');

const NEW_10_V260_ROUTES = [
  { route: '/v1/web-batch-extract', price: '0.005000' },
  { route: '/v1/prediction-market-odds', price: '0.005000' },
  { route: '/v1/defi-yield-tvl', price: '0.003000' },
  { route: '/v1/solana-wallet-intel', price: '0.002000' },
  { route: '/v1/tech-research-search', price: '0.003000' },
  { route: '/v1/osv-vuln-lookup', price: '0.002000' },
  { route: '/v1/ip-asn-threat-intel', price: '0.002000' },
  { route: '/v1/ens-basename-resolve', price: '0.001000' },
  { route: '/v1/evm-tx-receipt-decode', price: '0.002000' },
  { route: '/v1/github-release-pulse', price: '0.002000' },
];

const V250_ROUTES = [
  { route: '/v1/token-risk-verdict', price: '0.005000' },
  { route: '/v1/email-verify', price: '0.002000' },
  { route: '/v1/evm-wallet-gas-intel', price: '0.002000' },
  { route: '/v1/crypto-funding-pulse', price: '0.003000' },
  { route: '/v1/crypto-news-digest', price: '0.001000' },
  { route: '/v1/weather-alerts', price: '0.002000' },
  { route: '/v1/fx-stablecoin-rates', price: '0.002000' },
  { route: '/v1/domain-whois-rdap', price: '0.005000' },
  { route: '/v1/sec-ofac-compliance', price: '0.005000' },
];

const V240_ROUTES = [
  '/v1/pii-secret-redact',
  '/v1/sql-safety-lint',
  '/v1/cron-schedule-explain',
  '/v1/jwt-inspect-audit',
  '/v1/markdown-table-to-json',
  '/v1/regex-redos-audit',
  '/v1/robots-llms-audit',
  '/v1/http-headers-audit',
  '/v1/dependency-manifest-audit',
  '/v1/mcp-config-audit',
];

const V290_ROUTES = [
  { route: '/v1/prediction-arb-live', price: '0.005000' },
  { route: '/v1/kr/quote', price: '0.005000' },
  { route: '/v1/kr/investor-flow', price: '0.005000' },
  { route: '/v1/kr/financials', price: '0.005000' },
  { route: '/v1/kr/ohlcv', price: '0.003000' },
];

test('package.json defines v2.9.0, start script, stdio bin entrypoint & zero runtime dependencies', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.version, '2.9.0');
  assert.equal(pkg.scripts.start, 'node bin/mcp-stdio.mjs');
  assert.equal(pkg.bin['webin-x402-mcp-gateway'], 'bin/mcp-stdio.mjs');
  assert.equal(Object.keys(pkg.dependencies || {}).length, 0);
  assert.ok(fs.existsSync(path.join(root, 'bin/mcp-stdio.mjs')));
});

test('server.json, openapi.json & README.md advertise v2.9.0 with 46 paid endpoints, canonical x-payment-info, 46 previews & 19 Grade-A MCP tools', () => {
  const serverJson = JSON.parse(fs.readFileSync(path.join(root, 'server.json'), 'utf8'));
  const openApi = JSON.parse(fs.readFileSync(path.join(root, 'openapi.json'), 'utf8'));
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');

  assert.equal(serverJson.version, '2.9.0');
  assert.ok(serverJson.name.includes('x402-intelligence-gateway'));
  assert.ok(serverJson.description.length <= 100);

  assert.equal(openApi.info.version, '2.9.0');
  assert.ok(typeof openApi.info['x-guidance'] === 'string' && openApi.info['x-guidance'].length > 80);
  assert.ok(openApi.openapi.startsWith('3.'));
  assert.equal(Object.keys(openApi.paths || {}).length, 103);

  // Verify existing sweet spots & canonical x-payment-info remain intact
  assert.equal(openApi.paths['/v1/url-to-markdown'].post['x-payment-info'].price.amount, '0.002000');
  assert.equal(openApi.paths['/v1/domain-security-audit'].post['x-payment-info'].price.amount, '0.005000');
  assert.deepEqual(openApi.paths['/.well-known/x402'].get.security, []);

  for (const { route, price } of [...V290_ROUTES, ...NEW_10_V260_ROUTES, ...V250_ROUTES]) {
    for (const m of ['post', 'get']) {
      const op = openApi.paths[route]?.[m];
      assert.ok(op, `openapi.json missing ${m.toUpperCase()} ${route}`);
      assert.deepEqual(op['x-payment-info'], {
        price: { mode: 'fixed', currency: 'USD', amount: price },
        protocols: [{ x402: {} }],
      });
    }
    const previewRoute = route.replace('/v1/', '/v1/preview/');
    assert.ok(openApi.paths[previewRoute]?.get, `openapi.json missing GET ${previewRoute}`);
    assert.deepEqual(openApi.paths[previewRoute].get.security, []);
  }
  for (const route of V240_ROUTES) {
    assert.ok(openApi.paths[route]?.post?.['x-payment-info'], `openapi.json missing x-payment-info on POST ${route}`);
    assert.ok(openApi.paths[route]?.get?.['x-payment-info'], `openapi.json missing x-payment-info on GET ${route}`);
  }
  assert.equal(
    Object.keys(openApi.paths['/v1/ai-mcp-intel'].post.requestBody.content['application/json'].schema.properties).length,
    4
  );
  assert.equal(
    Object.keys(openApi.paths['/v1/kr-corporate-signals'].post.requestBody.content['application/json'].schema.properties).length,
    4
  );

  assert.ok(readme.includes('v2.9.0'));
  for (const { route } of [...V290_ROUTES, ...NEW_10_V260_ROUTES, ...V250_ROUTES]) {
    assert.ok(readme.includes(route), `README.md missing ${route}`);
  }
  assert.ok(
    readme.includes(
      '[![webinstudio-plugins/webin-x402-mcp-gateway MCP server](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway/badges/score.svg)](https://glama.ai/mcp/servers/webinstudio-plugins/webin-x402-mcp-gateway)'
    )
  );
});

test('stdio bridge returns JSON-RPC -32700 parse error for malformed input', async () => {
  const child = spawn(process.execPath, [path.join(root, 'bin/mcp-stdio.mjs')], {
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  let out = '';
  child.stdout.on('data', (d) => { out += d.toString(); });
  child.stdin.write('{not valid json}\n');
  child.stdin.end();
  await new Promise((resolve) => child.on('close', resolve));
  const msg = JSON.parse(out.trim());
  assert.equal(msg.jsonrpc, '2.0');
  assert.equal(msg.error.code, -32700);
});

test('stdio bridge sends v2.8.0 User-Agent and proxies tools/call cleanly to WEBIN_MCP_URL', async () => {
  let receivedUa = '';
  let receivedMethod = '';
  const server = http.createServer((req, res) => {
    receivedUa = req.headers['user-agent'] || '';
    let body = '';
    req.on('data', (chunk) => { body += chunk.toString(); });
    req.on('end', () => {
      const rpc = JSON.parse(body);
      receivedMethod = rpc.method;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ jsonrpc: '2.0', id: rpc.id, result: { ok: true, echoed: rpc.params?.name || null } }));
    });
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;

  try {
    const child = spawn(process.execPath, [path.join(root, 'bin/mcp-stdio.mjs')], {
      stdio: ['pipe', 'pipe', 'pipe'],
      env: { ...process.env, WEBIN_MCP_URL: `http://127.0.0.1:${port}/mcp` },
    });
    let out = '';
    child.stdout.on('data', (d) => { out += d.toString(); });
    child.stdin.write(JSON.stringify({
      jsonrpc: '2.0',
      id: 99,
      method: 'tools/call',
      params: { name: 'list_gateway_capabilities', arguments: {} },
    }) + '\n');
    child.stdin.end();
    await new Promise((resolve) => child.on('close', resolve));
    const msg = JSON.parse(out.trim());
    assert.equal(receivedUa, 'webin-x402-mcp-stdio/2.9.0');
    assert.equal(receivedMethod, 'tools/call');
    assert.equal(msg.id, 99);
    assert.equal(msg.result.ok, true);
    assert.equal(msg.result.echoed, 'list_gateway_capabilities');
  } finally {
    server.close();
  }
});

test('stdio bridge initializes with v2.9.0 instructions and lists all 19 Grade-A MCP tools (1-4 params, readOnlyHint, idempotentHint)', async () => {
  const child = spawn(process.execPath, [path.join(root, 'bin/mcp-stdio.mjs')], {
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  let out = '';
  child.stdout.on('data', (d) => { out += d.toString(); });
  child.stdin.write(JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'ci-test', version: '1.0' } },
  }) + '\n');
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }) + '\n');
  child.stdin.end();
  await new Promise((resolve) => child.on('close', resolve));

  const lines = out.trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const initResp = lines.find((m) => m.id === 1);
  const listResp = lines.find((m) => m.id === 2);

  assert.ok(initResp?.result?.serverInfo?.name);
  assert.equal(initResp?.result?.serverInfo?.version, '2.9.0');
  assert.ok(typeof initResp?.result?.instructions === 'string' && initResp.result.instructions.length > 100);

  const tools = listResp?.result?.tools || [];
  assert.equal(tools.length, 19, 'Expected 19 Grade-A MCP tools');

  const names = tools.map((t) => t.name);
  for (const name of names) {
    assert.ok(initResp.result.instructions.includes(name), `instructions missing tool ${name}`);
  }
  assert.ok(names.includes('list_gateway_capabilities'));
  assert.ok(names.includes('webin_free_sample'));
  assert.ok(names.includes('pii_secret_redactor'));
  assert.ok(names.includes('sql_and_jwt_security_guard'));
  assert.ok(names.includes('mcp_and_regex_security_audit'));
  assert.ok(names.includes('realtime_market_onchain_intel'));
  assert.ok(names.includes('live_web_verify_and_lookup'));
  assert.ok(names.includes('webin_defi_prediction_intel'));
  assert.ok(names.includes('webin_research_osv_infra_intel'));

  for (const tool of tools) {
    assert.equal(tool.annotations?.readOnlyHint, true, `readOnlyHint missing on ${tool.name}`);
    assert.equal(tool.annotations?.destructiveHint, false, `destructiveHint missing on ${tool.name}`);
    assert.equal(tool.annotations?.idempotentHint, true, `idempotentHint missing on ${tool.name}`);
    assert.equal(typeof tool.annotations?.openWorldHint, 'boolean', `openWorldHint missing on ${tool.name}`);
    const paramCount = Object.keys(tool.inputSchema?.properties || {}).length;
    assert.ok(paramCount >= 1 && paramCount <= 4, `Expected 1..4 params on ${tool.name}, got ${paramCount}`);
  }

  const sampleTool = tools.find((t) => t.name === 'webin_free_sample');
  assert.equal(sampleTool.inputSchema.properties.dataset.enum.length, 46);
});
