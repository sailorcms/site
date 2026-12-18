<script lang="ts">
	import type { PageData } from './$types';
	import { copyFor } from '../../copy';

	const { data }: { data: PageData } = $props();
	const t = $derived(copyFor(data.locale));
</script>

<svelte:head>
	<title>{t.pages.title}</title>
</svelte:head>

<div class="wrap">
	<header class="page-head">
		<h1>{t.pages.title}</h1>
	</header>

	{#if data.pages.length === 0}
		<p class="empty">{t.pages.empty}</p>
	{:else}
		<ul class="entries">
			{#each data.pages as item (item.id || item.slug)}
				<li class="entry">
					<h2>
						<!-- Each page's url carries its language prefix -->
						<a href={item.url}>{item.title}</a>
					</h2>
					{#if item.excerpt}<p>{item.excerpt}</p>{/if}
				</li>
			{/each}
		</ul>
	{/if}
</div>
