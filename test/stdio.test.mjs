import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');

test('package.json defines v2.3.1, start script, stdio bin entrypoint & zero runtime dependencies', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.version, '2.3.1');
  assert.equal(pkg.scripts.start, 'node bin/mcp-stdio.mjs');
  assert.equal(pkg.bin['webin-x402-mcp-gateway'], 'bin/mcp-stdio.mjs');
  assert.equal(Object.keys(pkg.dependencies || {}).length, 0);
  assert.ok(fs.existsSync(path.join(root, 'bin/mcp-stdio.mjs')));
});

test('server.json, openapi.json & README.md advertise v2.3.1 with 10 paid endpoints, 10 previews & trimmed schemas', () => {
  const serverJson = JSON.parse(fs.readFileSync(path.join(root, 'server.json'), 'utf8'));
  const openApi = JSON.parse(fs.readFileSync(path.join(root, 'openapi.json'), 'utf8'));
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');

  assert.equal(serverJson.version, '2.3.1');
  assert.ok(serverJson.name.includes('x402-intelligence-gateway'));
  assert.ok(serverJson.description.length <= 100);

  assert.equal(openApi.info.version, '2.3.1');
  assert.ok(openApi.openapi.startsWith('3.'));
  assert.ok(Object.keys(openApi.paths || {}).length >= 25);
  assert.equal(
    Object.keys(openApi.paths['/v1/ai-mcp-intel'].post.requestBody.content['application/json'].schema.properties).length,
    4
  );
  assert.equal(
    Object.keys(openApi.paths['/v1/kr-corporate-signals'].post.requestBody.content['application/json'].schema.properties).length,
    4
  );

  assert.ok(readme.includes('v2.3.1'));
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

test('stdio bridge sends v2.3.1 User-Agent and proxies tools/call cleanly to WEBIN_MCP_URL', async () => {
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
    assert.equal(receivedUa, 'webin-x402-mcp-stdio/2.3.1');
    assert.equal(receivedMethod, 'tools/call');
    assert.equal(msg.id, 99);
    assert.equal(msg.result.ok, true);
    assert.equal(msg.result.echoed, 'list_gateway_capabilities');
  } finally {
    server.close();
  }
});

test('stdio bridge initializes with v2.3.1 instructions and lists all 12 Grade-A MCP tools', async () => {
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
  assert.equal(initResp?.result?.serverInfo?.version, '2.3.1');
  assert.ok(typeof initResp?.result?.instructions === 'string' && initResp.result.instructions.length > 80);

  const tools = listResp?.result?.tools || [];
  assert.equal(tools.length, 12);

  const names = tools.map((t) => t.name);
  for (const name of names) {
    assert.ok(initResp.result.instructions.includes(name), `instructions missing tool ${name}`);
  }
  assert.ok(names.includes('list_gateway_capabilities'));
  assert.ok(names.includes('webin_free_sample'));
  assert.ok(names.includes('url_phishing_ssrf_safety_check'));
  assert.ok(names.includes('llm_json_repair_and_validate'));
  assert.ok(names.includes('prompt_injection_unicode_firewall'));
  assert.ok(names.includes('github_repo_due_diligence'));

  for (const tool of tools) {
    assert.equal(tool.annotations?.readOnlyHint, true, `readOnlyHint missing on ${tool.name}`);
    assert.equal(tool.annotations?.destructiveHint, false, `destructiveHint missing on ${tool.name}`);
    assert.equal(tool.annotations?.idempotentHint, true, `idempotentHint missing on ${tool.name}`);
    assert.equal(typeof tool.annotations?.openWorldHint, 'boolean', `openWorldHint missing on ${tool.name}`);
    const paramCount = Object.keys(tool.inputSchema?.properties || {}).length;
    assert.ok(paramCount >= 1 && paramCount <= 4, `Expected 1..4 params on ${tool.name}, got ${paramCount}`);
  }

  const aiTool = tools.find((t) => t.name === 'ai_model_mcp_security_intel');
  assert.equal(Object.keys(aiTool.inputSchema.properties).length, 4);
  assert.ok(
    aiTool.description.startsWith(
      'Returns macro AI model pricing/release benchmarks and ecosystem-wide MCP security advisories. For single-package version CVE lookups, use `package_osv_risk_brief` instead.'
    )
  );

  const krTool = tools.find((t) => t.name === 'kr_corporate_public_signals');
  assert.equal(Object.keys(krTool.inputSchema.properties).length, 4);
  assert.deepEqual(Object.keys(krTool.inputSchema.properties), [
    'tickers',
    'includeMarketOverview',
    'registryKeyword',
    'disclosuresPerTicker',
  ]);

  const sampleTool = tools.find((t) => t.name === 'webin_free_sample');
  assert.ok(sampleTool.description.startsWith('Returns a capped free preview sample of one dataset'));
  assert.equal(sampleTool.inputSchema.properties.dataset.enum.length, 10);
});
