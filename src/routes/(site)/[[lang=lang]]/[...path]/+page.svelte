<script lang="ts">
	import type { PageData } from './$types';
	import { edit } from 'sailorcms/utils/edit';
	import Blocks from '../../blocks/Blocks.svelte';
	import { copyFor } from '../../copy';

	const { data }: { data: PageData } = $props();

	const t = $derived(copyFor(data.locale));
	// A page is built from blocks; one that opens with a big heading block skips the plain one
	const blocks = $derived(data.blocks ?? []);
	const opensWithHeading = $derived(['hero', 'intro'].includes(blocks[0]?.blockType));
</script>

<svelte:head>
	<!-- SEO meta tags from Sailor's SEO utilities -->
	{@html data.metaTags}
	{@html data.jsonLd}
</svelte:head>

<article class="page" {...edit(data.page)}>
	{#if data.page.isFallback}
		<p class="wrap meta fallback">{t.pages.untranslated}</p>
	{/if}

	{#if !opensWithHeading}
		<header class="wrap page-head">
			<h1 {...edit(data.page, 'title')}>{data.page.title}</h1>
			{#if data.page.excerpt}<p class="standfirst" {...edit(data.page, 'excerpt')}>
					{data.page.excerpt}
				</p>{/if}
		</header>
	{/if}

	{#if blocks.length}
		<Blocks {blocks} locale={data.locale} {t} pageTitle={data.page.title} />
	{:else}
		<div class="wrap">
			<p class="empty">{t.pages.emptyPage}</p>
		</div>
	{/if}
</article>

<style>
	.page {
		display: flex;
		flex-direction: column;
		gap: clamp(2.5rem, 6vw, 4rem);
	}

	.fallback {
		padding-top: 1.5rem;
	}
</style>
