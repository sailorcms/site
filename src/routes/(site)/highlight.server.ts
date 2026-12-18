/**
 * Colours the code samples in the site's blocks, on the server, so visitors
 * get coloured HTML and no highlighter in their bundle. The colours are CSS
 * variables (--shiki-*), set in app.css from the Harbour palette.
 */
import { createCssVariablesTheme, createHighlighter, createJavaScriptRegexEngine } from 'shiki';

type Lang = 'typescript' | 'svelte' | 'shellscript' | 'json';

const theme = createCssVariablesTheme({
	name: 'harbour',
	variablePrefix: '--shiki-',
	fontStyle: true
});

// One highlighter for the server's lifetime; loading the grammars is the slow part
let highlighter: ReturnType<typeof createHighlighter> | undefined;
const getHighlighter = () =>
	(highlighter ??= createHighlighter({
		themes: [theme],
		langs: ['typescript', 'svelte', 'shellscript', 'json', 'javascript', 'css', 'dotenv'],
		engine: createJavaScriptRegexEngine()
	}));

/** The language from a file name in the caption, else from how the code starts. */
export function guessLanguage(code: string, caption?: string | null): Lang {
	const ext = caption?.match(/\.(\w+)\s*$/)?.[1];
	if (ext === 'svelte' || ext === 'html') return 'svelte';
	if (ext === 'json') return 'json';
	if (ext === 'sh' || ext === 'bash') return 'shellscript';
	if (ext && ['ts', 'js', 'mjs', 'mts'].includes(ext)) return 'typescript';

	const start = code.trimStart();
	if (start.startsWith('<')) return 'svelte';
	if (/^(\$ )?(npm|npx|pnpm|bun|bunx|yarn|git|claude|curl|cd) /.test(start)) return 'shellscript';
	if (/^[[{]/.test(start)) return 'json';
	return 'typescript';
}

/** The code as coloured spans, to go inside the page's own <pre><code>. */
export async function highlight(code: string, lang: Lang): Promise<string> {
	const html = (await getHighlighter()).codeToHtml(code, { lang, theme: 'harbour' });
	return html.replace(/^<pre[^>]*><code>/, '').replace(/<\/code><\/pre>$/, '');
}

// The names code blocks in the docs use, for the grammars loaded above
const languages: Record<string, string> = {
	ts: 'typescript',
	typescript: 'typescript',
	js: 'javascript',
	javascript: 'javascript',
	svelte: 'svelte',
	html: 'svelte',
	bash: 'shellscript',
	sh: 'shellscript',
	shell: 'shellscript',
	json: 'json',
	css: 'css',
	env: 'dotenv',
	dotenv: 'dotenv'
};

/**
 * A code block by the language it's tagged with, as coloured spans; '' when
 * the language isn't one of the loaded grammars, so the block stays plain.
 */
export async function highlightCode(code: string, lang: string): Promise<string> {
	const grammar = languages[lang.toLowerCase()];
	if (!grammar) return '';
	const html = (await getHighlighter()).codeToHtml(code, { lang: grammar, theme: 'harbour' });
	return html.replace(/^<pre[^>]*><code>/, '').replace(/<\/code><\/pre>$/, '');
}

type AnyBlock = { blockType: string };
type Row = Record<string, unknown>;

/**
 * Adds `codeHtml` next to each code field in a page's blocks: the Steps
 * block's samples, the Highlight block's code and the Showcase's stops. The plain `code` stays, for
 * on-page editing and as the fallback.
 */
export async function highlightBlocks<T extends AnyBlock>(blocks: T[] | null | undefined) {
	if (!blocks?.length) return blocks ?? [];
	const jobs: Promise<void>[] = [];
	const add = (row: Row, caption?: unknown) => {
		if (typeof row.code !== 'string' || !row.code.trim()) return;
		const code = row.code;
		jobs.push(
			highlight(code, guessLanguage(code, typeof caption === 'string' ? caption : null)).then(
				(html) => void (row.codeHtml = html),
				// A sample that won't colour still shows, plain
				() => undefined
			)
		);
	};
	for (const block of blocks as unknown as (AnyBlock & Row)[]) {
		if (block.blockType === 'steps' && Array.isArray(block.samples)) {
			for (const sample of block.samples as Row[]) add(sample, sample.caption);
		} else if (block.blockType === 'highlight') {
			add(block);
		} else if (block.blockType === 'showcase' && Array.isArray(block.stops)) {
			for (const stop of block.stops as Row[]) add(stop, stop.caption);
		}
	}
	await Promise.all(jobs);
	return blocks;
}
