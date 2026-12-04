import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const shell = await readFile(new URL('src/shell.html', root), 'utf8');
const pool = await readFile(new URL('src/pool.html', root));
const marker = '__POOL_HTML_BASE64__';
if (shell.split(marker).length !== 2) {
  throw new Error('Expected a single pool placeholder in src/shell.html');
}
await writeFile(new URL('index.html', root), shell.replace(marker, pool.toString('base64')));
