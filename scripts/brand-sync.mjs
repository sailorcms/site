#!/usr/bin/env node
/**
 * Copies Sailor's brand profile (../profile, built by its source/build.py)
 * into static/brand, where sailorcms.io serves it at /brand. Run it again
 * whenever the profile changes:
 *
 *   bun run brand:sync
 *
 * The page's links are relative, and Sailor drops trailing slashes, so the
 * copy gets <base href="/brand/"> to keep them pointing into /brand/.
 */
import { cp, readFile, rm, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const from = path.resolve(root, process.argv[2] ?? '../profile');
const to = path.join(root, 'static/brand');

try {
	await access(path.join(from, 'index.html'));
} catch {
	console.error(`No index.html in ${from}. Build the profile first (source/build.py).`);
	process.exit(1);
}

// The generator stays with the profile; everything it made comes along
const skip = new Set(['source']);

await rm(to, { recursive: true, force: true });
await cp(from, to, {
	recursive: true,
	filter: (src) => !skip.has(path.relative(from, src).split(path.sep)[0])
});

const indexPath = path.join(to, 'index.html');
let html = await readFile(indexPath, 'utf8');
if (!/<base\s/i.test(html)) {
	html = html.replace(/<head([^>]*)>/i, '<head$1>\n<base href="/brand/">');
}
await writeFile(indexPath, html);

console.log(`Copied ${path.relative(root, from)} to static/brand; served at /brand`);
