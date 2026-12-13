import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');

test('package.json defines start script and stdio bin entrypoint', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.scripts.start, 'node bin/mcp-stdio.mjs');
  assert.equal(pkg.bin['webin-x402-mcp-gateway'], 'bin/mcp-stdio.mjs');
  assert.ok(fs.existsSync(path.join(root, 'bin/mcp-stdio.mjs')));
});

test('server.json and openapi.json are valid JSON manifests', () => {
  const serverJson = JSON.parse(fs.readFileSync(path.join(root, 'server.json'), 'utf8'));
  const openApi = JSON.parse(fs.readFileSync(path.join(root, 'openapi.json'), 'utf8'));
  assert.ok(serverJson.name.includes('x402-intelligence-gateway'));
  assert.ok(openApi.openapi.startsWith('3.'));
  assert.ok(Object.keys(openApi.paths || {}).length >= 8);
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

test('stdio bridge initializes with instructions and lists all 12 live MCP tools', async () => {
  const child = spawn(process.execPath, [path.join(root, 'bin/mcp-stdio.mjs')], {
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  let out = '';
  child.stdout.on('data', (d) => { out += d.toString(); });
  child.stdin.write(JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'ci-test', version: '1.0' } },
  }) + '\n');
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }) + '\n');
  child.stdin.end();
  await new Promise((resolve) => child.on('close', resolve));
  const lines = out.trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const initResp = lines.find((m) => m.id === 1);
  const listResp = lines.find((m) => m.id === 2);
  assert.ok(initResp?.result?.serverInfo?.name);
  assert.ok(typeof initResp?.result?.instructions === 'string' && initResp.result.instructions.length > 50);
  assert.equal(listResp?.result?.tools?.length, 12);
  const names = listResp.result.tools.map((t) => t.name);
  assert.ok(names.includes('list_gateway_capabilities'));
  assert.ok(names.includes('webin_free_sample'));
  assert.ok(names.includes('url_phishing_ssrf_safety_check'));
  assert.ok(names.includes('llm_json_repair_and_validate'));
  assert.ok(names.includes('prompt_injection_unicode_firewall'));
  assert.ok(names.includes('github_repo_due_diligence'));
});
