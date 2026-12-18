#!/usr/bin/env node
/**
 * Copies Sailor's docs (the Markdown in ../docs, the sailorcms/docs repo) into src/content/docs,
 * where sailorcms.io renders them at /docs. The files are copied as they are;
 * the Jekyll leftovers ({% link %}, {: .class }) are dealt with when a page
 * is rendered (src/routes/(site)/docs.server.ts). Run it again when the docs
 * change:
 *
 *   bun run docs:sync
 */
import { cp, readdir, rm, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const from = path.resolve(root, process.argv[2] ?? '../docs');
const to = path.join(root, 'src/content/docs');

try {
	await access(path.join(from, 'index.md'));
} catch {
	console.error(`No index.md in ${from}.`);
	process.exit(1);
}

// Markdown only; Jekyll's own files (_config.yml, _sass) stay behind
const keep = (src) => {
	const rel = path.relative(from, src);
	if (!rel) return true;
	if (rel.split(path.sep).some((part) => part.startsWith('_') || part.startsWith('.')))
		return false;
	return !path.extname(src) || src.endsWith('.md');
};

await rm(to, { recursive: true, force: true });
await cp(from, to, { recursive: true, filter: keep });

let count = 0;
const walk = async (dir) => {
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		if (entry.isDirectory()) await walk(path.join(dir, entry.name));
		else if (entry.name.endsWith('.md')) count++;
	}
};
await walk(to);
console.log(`Copied ${count} pages from ${path.relative(root, from)} to src/content/docs`);
