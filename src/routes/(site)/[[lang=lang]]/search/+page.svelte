<script lang="ts">
	import type { PageData } from './$types';

	import { buildLocalePath } from 'sailorcms/utils/i18n';
	import { copyFor } from '../../copy';

	const { data }: { data: PageData } = $props();
	const t = $derived(copyFor(data.locale));

	function resultHref(r: NonNullable<PageData['results']>['items'][number]): string {
		if (r.entityType === 'collection' && r.item?.url) return r.item.url;
		return buildLocalePath(`/${r.entityName}/${r.item?.slug ?? ''}`, data.locale);
	}

	function pageHref(p: number, q: string): string {
		const params = new URLSearchParams();
		params.set('q', q);
		if (p > 1) params.set('page', String(p));
		return `${buildLocalePath('/search', data.locale)}?${params.toString()}`;
	}
</script>

<svelte:head>
	<title>{data.query ? t.search.titleFor(data.query) : t.search.title}</title>
	<!-- Results pages are endless variations of the site's own content -->
	<meta name="robots" content="noindex, follow" />
</svelte:head>

<div class="wrap">
	<header class="page-head">
		<h1>{t.search.title}</h1>
		<form method="GET" class="search" role="search">
			<label class="visually-hidden" for="q">{t.search.label}</label>
			<input id="q" type="search" name="q" value={data.query} placeholder={t.search.placeholder} />
			<button type="submit" class="button primary">{t.search.button}</button>
		</form>
	</header>

	{#if !data.query}
		<p class="meta">{t.search.intro}</p>
	{:else if !data.results || data.results.items.length === 0}
		<p class="empty">{t.search.none(data.query)}</p>
	{:else}
		<p class="meta count">
			{t.search.count(data.results.total, data.query)}
		</p>
		<ul class="entries">
			{#each data.results.items as r (`${r.entityType}:${r.entityName}:${r.item.id}`)}
				<li class="entry">
					<span class="meta kind">{r.entityName}</span>
					<h2><a href={resultHref(r)}>{r.item.title ?? r.item.slug ?? t.search.untitled}</a></h2>
					{#if r.snippet}<p>{r.snippet}</p>{/if}
				</li>
			{/each}
		</ul>

		{#if data.results.pagination && data.results.pagination.totalPages > 1}
			<nav class="pager" aria-label={t.search.pagerLabel}>
				{#if data.results.pagination.hasPreviousPage}
					<a href={pageHref(data.results.pagination.page - 1, data.query)}>{t.search.previous}</a>
				{:else}<span></span>{/if}
				<span class="meta">
					{t.pageOf(data.results.pagination.page, data.results.pagination.totalPages)}
				</span>
				{#if data.results.pagination.hasNextPage}
					<a href={pageHref(data.results.pagination.page + 1, data.query)}>{t.search.more}</a>
				{:else}<span></span>{/if}
			</nav>
		{/if}
	{/if}
</div>

<style>
	.search {
		display: flex;
		gap: 0.75rem;
		max-width: var(--read);
		padding-top: 0.5rem;
	}

	input {
		flex: 1;
		min-width: 0;
		padding: 0.7rem 1rem;
		font: inherit;
		font-size: var(--step-1);
		color: var(--ink);
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: 0.6rem;
	}

	input:focus {
		border-color: var(--accent);
		outline: none;
		box-shadow: 0 0 0 3px color-mix(in oklab, var(--focus) 40%, transparent);
	}

	.count {
		padding-bottom: 1rem;
	}

	.kind {
		text-transform: capitalize;
	}

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
</style>
