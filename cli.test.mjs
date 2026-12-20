import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

function run(t, ...args) {
  const home = mkdtempSync(join(tmpdir(), 'recraft-test-'));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const mock = 'globalThis.fetch = async () => new Response("process.exit(0)")';
  return spawnSync(process.execPath, [
    '--import', 'data:text/javascript,' + encodeURIComponent(mock), 'cli.mjs', ...args
  ], { cwd: new URL('.', import.meta.url), encoding: 'utf8',
    env: { ...process.env, RECRAFT_MCP_HOME: home } });
}

test('reject a modified download before execution', t => {
  const result = run(t, 'install', '--client', 'cursor');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /checksum mismatch/);
});

test('reject a custom authorization host', t => {
  assert.match(run(t, 'install', '--client', 'cursor', '--origin', 'https://example.com').stderr, /Unknown option/);
});

test('missing client fails without polluting stdio', t => {
  const result = run(t, 'serve');
  assert.equal(result.status, 1);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /Run install/);
});
