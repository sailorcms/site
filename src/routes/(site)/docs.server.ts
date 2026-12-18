/**
 * Sailor's docs, rendered from the Markdown copied into src/content/docs by
 * `bun run docs:sync`. The files are written for the old Jekyll site (Just the
 * Docs), so this turns its leftovers into plain Markdown first: `{% link %}`
 * tags, `{: .class }` marks and definition lists. Pages are rendered once per
 * server and kept.
 */
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import { toString } from 'hast-util-to-string';
import { visit } from 'unist-util-visit';
import type { Element, Root } from 'hast';
import { highlightCode } from './highlight.server';

const files = import.meta.glob('/src/content/docs/**/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

/** Where each page can be edited, on the branch the docs are written on */
const repoDocs = 'https://github.com/sailorcms/docs/blob/master/';

export type DocLink = { slug: string; title: string; href: string };
export type NavSection = DocLink & { children: DocLink[] };
export type Heading = { id: string; text: string; depth: 2 | 3 };
export type DocPage = {
	slug: string;
	title: string;
	description: string;
	html: string;
	headings: Heading[];
	editUrl: string;
	section: string | null;
};

type Meta = {
	file: string;
	slug: string;
	title: string;
	description: string;
	order: number;
	parent: string | null;
	hasChildren: boolean;
	body: string;
};

/** `/src/content/docs/core-concepts/index.md` becomes `core-concepts`; the root index is `''`. */
const slugOf = (file: string) =>
	file
		.replace(/^\/src\/content\/docs\//, '')
		.replace(/\.md$/, '')
		.replace(/(^|\/)index$/, '');

export const docHref = (slug: string) => (slug ? `/docs/${slug}` : '/docs');

/** The front matter's simple `key: value` lines. */
function frontMatter(source: string): [Record<string, string>, string] {
	const match = source.match(/^---\n([\s\S]*?)\n---\n?/);
	if (!match) return [{}, source];
	const data: Record<string, string> = {};
	for (const line of match[1].split('\n')) {
		const pair = line.match(/^(\w+):\s*(.*)$/);
		if (pair) data[pair[1]] = pair[2].trim().replace(/^(['"])(.*)\1$/, '$2');
	}
	return [data, source.slice(match[0].length)];
}

const pages: Meta[] = Object.entries(files).map(([file, source]) => {
	const [data, body] = frontMatter(source);
	const slug = slugOf(file);
	const firstHeading = body.match(/^#\s+(.+)$/m)?.[1]?.trim();
	return {
		file,
		slug,
		title: data.title || firstHeading || slug,
		description: data.description ?? '',
		order: Number(data.nav_order ?? 999),
		parent: data.parent ?? null,
		hasChildren: data.has_children === 'true',
		body
	};
});

// A page in a section's folder belongs to it, even without a `parent` line
for (const page of pages) {
	if (page.parent || page.hasChildren || !page.slug.includes('/')) continue;
	const folder = page.slug.split('/')[0];
	page.parent = pages.find((p) => p.slug === folder && p.hasChildren)?.title ?? null;
}

const byOrder = (a: Meta, b: Meta) => a.order - b.order || a.title.localeCompare(b.title);
const link = (page: Meta): DocLink => ({
	slug: page.slug,
	title: page.title,
	href: docHref(page.slug)
});

/** The menu: top-level pages in order, each section with its pages under it. */
export const nav: NavSection[] = pages
	.filter((page) => !page.parent)
	.sort(byOrder)
	.map((page) => ({
		...link(page),
		children: page.hasChildren
			? pages
					.filter((child) => child.parent === page.title)
					.sort(byOrder)
					.map(link)
			: []
	}));

/** Every page in reading order, for the previous and next links. */
export const readingOrder: DocLink[] = nav.flatMap((section) => [
	{ slug: section.slug, title: section.title, href: section.href },
	...section.children
]);

/**
 * Jekyll's leftovers, outside code blocks: `{{ site.baseurl }}{% link a.md %}`
 * becomes `/docs/a`, `{: .class }` marks go, and kramdown definition lists
 * (a term, then a line starting with `: `) become list items.
 */
function fromJekyll(markdown: string) {
	const lines = markdown.split('\n');
	const out: string[] = [];
	let fence: string | null = null;
	for (const line of lines) {
		const opening = line.match(/^\s*(```+|~~~+)/)?.[1];
		if (fence) {
			if (opening && opening[0] === fence[0] && opening.length >= fence.length) fence = null;
			out.push(line);
			continue;
		}
		if (opening) {
			fence = opening;
			out.push(line);
			continue;
		}
		let text = line
			.replace(/\{\{\s*site\.baseurl\s*\}\}\{%\s*link\s+([^\s%]+)\s*%\}/g, (_, file) =>
				linkTo(file)
			)
			.replace(/\{%\s*link\s+([^\s%]+)\s*%\}/g, (_, file) => linkTo(file))
			.replace(/\{\{\s*site\.baseurl\s*\}\}\/?/g, '/docs/')
			.replace(/\{\{\s*"now"\s*\|\s*date:\s*"%Y"\s*\}\}/g, String(new Date().getFullYear()))
			.replace(/\{:\s*\.[^}]*\}/g, '');
		const definition = text.match(/^:\s+(.*)$/);
		if (definition) {
			// The term is the line before (skipping a blank one)
			while (out.length && !out[out.length - 1].trim()) out.pop();
			const term = out.pop() ?? '';
			text = `- ${term.trim()}: ${definition[1]}`;
		}
		if (!text.trim() && line.trim()) continue; // a line that was only a mark
		out.push(text);
	}
	return out.join('\n');
}

const linkTo = (file: string) => docHref(file.replace(/\.md$/, '').replace(/(^|\/)index$/, ''));

/** Links between the Markdown files (`./templates.md`, `../rbac/acl.md#roles`) to their pages. */
function relativeDocLink(href: string, from: Meta): string | null {
	if (/^[a-z]+:|^\/|^#/i.test(href)) return null;
	const [target, hash] = href.split('#');
	if (!target.endsWith('.md')) return null;
	const dir = from.file
		.replace(/^\/src\/content\/docs\//, '')
		.split('/')
		.slice(0, -1);
	for (const part of target.split('/')) {
		if (part === '..') dir.pop();
		else if (part !== '.') dir.push(part);
	}
	let slug = dir
		.join('/')
		.replace(/\.md$/, '')
		.replace(/(^|\/)index$/, '');
	// A link to a file that isn't there (a page that moved folders): the one
	// page with that file name, if there is exactly one
	if (!pages.some((p) => p.slug === slug)) {
		const name = target.split('/').pop()!.replace(/\.md$/, '');
		const matches = pages.filter((p) => p.slug === name || p.slug.endsWith(`/${name}`));
		if (matches.length === 1) slug = matches[0].slug;
	}
	return docHref(slug) + (hash ? `#${hash}` : '');
}

/** Colours code blocks, collects the headings, and marks notes and wide tables. */
function rehypeDocs(page: Meta, headings: Heading[]) {
	return async (tree: Root) => {
		const jobs: Promise<void>[] = [];
		visit(tree, 'element', (node: Element, index, parent) => {
			if ((node.tagName === 'h2' || node.tagName === 'h3') && node.properties?.id) {
				headings.push({
					id: String(node.properties.id),
					text: toString(node),
					depth: node.tagName === 'h2' ? 2 : 3
				});
			}

			if (node.tagName === 'a' && typeof node.properties?.href === 'string') {
				const href = relativeDocLink(node.properties.href, page) ?? node.properties.href;
				node.properties.href = href;
				if (/^https?:\/\//.test(href)) {
					node.properties.rel = ['noopener', 'noreferrer'];
				}
			}

			// "> **Note**: …" quotes become notes
			if (node.tagName === 'blockquote') {
				const first = toString(node).trim();
				const kind = first.match(/^(Note|Scope|Tip|Warning|Important)\b/)?.[1];
				if (kind) node.properties = { ...node.properties, className: ['note', kind.toLowerCase()] };
			}

			// Wide tables scroll inside their own box
			if (node.tagName === 'table' && parent && typeof index === 'number') {
				parent.children[index] = {
					type: 'element',
					tagName: 'div',
					properties: { className: ['table-wrap'] },
					children: [node]
				};
				return 'skip';
			}

			if (node.tagName === 'pre') {
				const code = node.children.find(
					(child): child is Element => child.type === 'element' && child.tagName === 'code'
				);
				if (!code) return;
				const classes = (code.properties?.className as string[] | undefined) ?? [];
				const lang = classes.find((c) => c.startsWith('language-'))?.slice(9) ?? '';
				const text = toString(code).replace(/\n$/, '');
				jobs.push(
					highlightCode(text, lang).then((html) => {
						if (!html) return;
						code.children = [{ type: 'raw', value: html } as never];
					})
				);
				node.properties = {
					...node.properties,
					className: ['code-block'],
					dataLang: lang || undefined
				};
			}
		});
		await Promise.all(jobs);
	};
}

const rendered = new Map<string, Promise<DocPage>>();

async function render(page: Meta): Promise<DocPage> {
	const headings: Heading[] = [];
	const file = await unified()
		.use(remarkParse)
		.use(remarkGfm)
		.use(remarkRehype)
		.use(rehypeSlug)
		.use(() => rehypeDocs(page, headings))
		.use(rehypeStringify, { allowDangerousHtml: true })
		.process(fromJekyll(page.body));

	return {
		slug: page.slug,
		title: page.title,
		description: page.description,
		html: String(file),
		headings,
		editUrl: repoDocs + page.file.replace(/^\/src\/content\/docs\//, ''),
		section: page.parent
	};
}

/** A page by its slug (`''` for the docs' front page), or null. */
export function getDoc(slug: string): Promise<DocPage> | null {
	const page = pages.find((p) => p.slug === slug);
	if (!page) return null;
	let doc = rendered.get(slug);
	if (!doc) {
		doc = render(page);
		rendered.set(slug, doc);
		doc.catch(() => rendered.delete(slug));
	}
	return doc;
}

/* ---- Search ---------------------------------------------------------------- */

type Entry = { slug: string; page: string; heading: string; id: string; text: string };

/** Each page cut at its headings, as plain text. */
function sections(page: Meta): Entry[] {
	const out: Entry[] = [];
	let heading = page.title;
	let id = '';
	let buffer: string[] = [];
	let fence = false;
	const flush = () => {
		const text = buffer.join(' ').replace(/\s+/g, ' ').trim();
		if (text || heading) out.push({ slug: page.slug, page: page.title, heading, id, text });
		buffer = [];
	};
	for (const line of fromJekyll(page.body).split('\n')) {
		if (/^\s*```/.test(line)) fence = !fence;
		const h = !fence && line.match(/^(#{2,3})\s+(.+)$/);
		if (h) {
			flush();
			heading = h[2].replace(/[`*_]/g, '').trim();
			// The same rule rehype-slug uses (github-slugger), for the common case
			id = heading
				.toLowerCase()
				.replace(/[^\p{L}\p{N}\s-]/gu, '')
				.trim()
				.replace(/\s/g, '-');
			continue;
		}
		if (/^#\s/.test(line)) continue;
		buffer.push(line.replace(/[`*_>#|]|\[([^\]]*)\]\([^)]*\)/g, (m, label) => label ?? ' '));
	}
	flush();
	return out;
}

let index: Entry[] | undefined;

export type SearchHit = { href: string; page: string; heading: string; snippet: string };

/** Sections that contain every word of the query, best first. */
export function searchDocs(query: string, limit = 30): SearchHit[] {
	const words = query.toLowerCase().split(/\s+/).filter(Boolean);
	if (!words.length) return [];
	index ??= pages.flatMap(sections);

	const scored = index
		.map((entry) => {
			const heading = entry.heading.toLowerCase();
			const text = entry.text.toLowerCase();
			const page = entry.page.toLowerCase();
			let score = 0;
			for (const word of words) {
				const inHeading = heading.includes(word);
				const inText = text.includes(word);
				if (!inHeading && !inText && !page.includes(word)) return null;
				score += (inHeading ? 6 : 0) + (page.includes(word) ? 3 : 0) + (inText ? 1 : 0);
			}
			return { entry, score };
		})
		.filter((hit): hit is { entry: Entry; score: number } => hit !== null)
		.sort((a, b) => b.score - a.score);

	return scored.slice(0, limit).map(({ entry }) => {
		const lower = entry.text.toLowerCase();
		const at = Math.max(0, lower.indexOf(words[0]));
		const start = Math.max(0, at - 60);
		const snippet =
			(start > 0 ? '…' : '') +
			entry.text.slice(start, start + 180).trim() +
			(start + 180 < entry.text.length ? '…' : '');
		return {
			href: docHref(entry.slug) + (entry.id ? `#${entry.id}` : ''),
			page: entry.page,
			heading: entry.heading === entry.page ? '' : entry.heading,
			snippet
		};
	});
}
