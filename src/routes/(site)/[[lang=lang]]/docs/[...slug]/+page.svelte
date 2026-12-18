<script lang="ts">
	import { copyFor } from '../../../copy';
	import Toc from './Toc.svelte';

	let { data } = $props();
	const t = $derived(copyFor(data.locale).docs);
	const doc = $derived(data.doc);
	// The docs' front page keeps the site's name in its title
	const title = $derived(doc.slug ? `${doc.title} · Sailor docs` : 'Sailor docs');
</script>

<svelte:head>
	<title>{title}</title>
	{#if doc.description}<meta name="description" content={doc.description} />{/if}
</svelte:head>

<div class="doc-grid">
	<article class="doc" lang="en">
		{#if doc.section}<p class="eyebrow">{doc.section}</p>{/if}
		{#if t.englishOnly}<p class="english-only" lang={data.locale}>{t.englishOnly}</p>{/if}
		<!-- Rendered from the Markdown in src/content/docs, on the server -->
		<div class="prose doc-body">{@html doc.html}</div>

		<footer class="doc-foot">
			<a class="edit" href={doc.editUrl} rel="noopener noreferrer">{t.edit}</a>
			<nav class="pager" aria-label={t.menu}>
				{#if data.previous}
					<a class="prev" href={data.previous.href}>
						<span>{t.previous}</span>
						{data.previous.title}
					</a>
				{/if}
				{#if data.next}
					<a class="next" href={data.next.href}>
						<span>{t.next}</span>
						{data.next.title}
					</a>
				{/if}
			</nav>
		</footer>
	</article>

	{#if doc.headings.length > 1}
		<Toc headings={doc.headings} title={t.onThisPage} />
	{/if}
</div>

<style>
	.doc-grid {
		display: grid;
		gap: 3rem;
	}

	@media (min-width: 80rem) {
		.doc-grid {
			grid-template-columns: minmax(0, 1fr) 13rem;
		}
	}

	.doc {
		min-width: 0;
		max-width: 48rem;
	}

	.doc > .eyebrow {
		margin-bottom: 0.75rem;
	}

	.english-only {
		font-size: 0.875rem;
		color: var(--muted);
		margin-bottom: 1rem;
	}

	/* The rendered Markdown */
	.doc-body {
		max-width: none;
	}

	.doc-body :global(h1) {
		font-size: var(--step-4);
		letter-spacing: -0.035em;
		line-height: 1.1;
	}

	.doc-body :global(h2),
	.doc-body :global(h3) {
		scroll-margin-top: 5rem;
		letter-spacing: -0.02em;
	}

	.doc-body :global(h2) {
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
	}

	.doc-body :global(a) {
		color: var(--accent);
		text-underline-offset: 0.15em;
	}

	.doc-body :global(pre.code-block) {
		background: var(--deep);
		color: var(--deep-ink);
		border: 1px solid var(--deep-line);
		font-size: 0.8125rem;
		line-height: 1.6;
	}

	.doc-body :global(pre.code-block code) {
		font-size: inherit;
		background: none;
		padding: 0;
	}

	.doc-body :global(.table-wrap) {
		overflow-x: auto;
		border: 1px solid var(--line);
		border-radius: var(--radius);
	}

	.doc-body :global(table) {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.875rem;
		line-height: 1.5;
	}

	.doc-body :global(th),
	.doc-body :global(td) {
		text-align: left;
		vertical-align: top;
		padding: 0.55rem 0.8rem;
		border-bottom: 1px solid var(--line);
	}

	.doc-body :global(tr:last-child td) {
		border-bottom: 0;
	}

	.doc-body :global(th) {
		background: var(--subtle);
		font-weight: 600;
	}

	.doc-body :global(blockquote.note) {
		color: var(--ink);
		border-left: 3px solid var(--accent);
		background: color-mix(in oklab, var(--accent) 8%, transparent);
		border-radius: 0 var(--radius) var(--radius) 0;
		padding: 0.75rem 1rem;
	}

	.doc-body :global(blockquote.note.warning),
	.doc-body :global(blockquote.note.important) {
		border-left-color: #c98a1a;
		background: color-mix(in oklab, #c98a1a 10%, transparent);
	}

	.doc-foot {
		margin-top: 3rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
		display: grid;
		gap: 1.5rem;
	}

	.edit {
		font-size: 0.875rem;
		color: var(--muted);
	}

	.pager {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
	}

	.pager a {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		padding: 0.9rem 1.1rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		text-decoration: none;
		color: var(--ink);
		font-weight: 600;
	}

	.pager a:hover {
		border-color: var(--accent);
	}

	.pager span {
		font-size: 0.8125rem;
		font-weight: 400;
		color: var(--muted);
	}

	.pager .next {
		grid-column: 2;
		text-align: right;
	}
</style>
