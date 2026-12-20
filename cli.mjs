#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const url = 'https://recraft.design/api/mcp/install.mjs';
const digest = '7417f4ce7d3b99edd9e23b4199b84374b4d7edb23b964fbca10cbecf455ea62f';
const usage = `Recraft Design MCP (Node.js 20+, Recraft Pro)
  install --client codex|claude-code|cursor [--manual] [--no-browser] [--reauthorize]
  serve | status | logout | check`;

async function main() {
  const [action, ...args] = process.argv.slice(2);
  if (!action || action === '--help' || action === 'help') return console.log(usage);
  if (Number(process.versions.node.split('.')[0]) < 20) throw Error('Node.js 20+ required');
  if (['serve', 'status', 'logout'].includes(action) && !args.length) {
    const base = process.platform === 'win32'
      ? join(process.env.LOCALAPPDATA || join(homedir(), 'AppData', 'Local'), 'Recraft', 'MCP')
      : join(homedir(), '.recraft', 'mcp');
    const file = resolve(process.env.RECRAFT_MCP_HOME || base, 'recraft-mcp.mjs');
    process.argv[1] = file;
    return import(pathToFileURL(file).href).catch(error => {
      if (error.code === 'ERR_MODULE_NOT_FOUND') throw Error('Run install --client first.');
      throw error;
    });
  }
  if (action === 'install') {
    const { values } = parseArgs({ args, options: {
      client: { type: 'string' }, manual: { type: 'boolean' },
      'no-browser': { type: 'boolean' }, reauthorize: { type: 'boolean' }
    } });
    if (!['codex', 'claude-code', 'cursor'].includes(values.client)) throw Error(usage);
  } else if (action !== 'check' || args.length) throw Error(usage);

  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw Error('Client download failed: HTTP ' + response.status);
  const data = Buffer.from(await response.arrayBuffer());
  if (createHash('sha256').update(data).digest('hex') !== digest) {
    throw Error('Client checksum mismatch. Check the latest release before retrying.');
  }
  if (action === 'check') return console.log('Recraft client verified.');
  const dir = await mkdtemp(join(tmpdir(), 'recraft-'));
  try {
    const file = join(dir, 'recraft-mcp.mjs');
    await writeFile(file, data, { mode: 0o600, flag: 'wx' });
    process.argv[1] = file;
    await import(pathToFileURL(file).href);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
