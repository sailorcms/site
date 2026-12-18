<script lang="ts">
	import { copyFor } from '../../../copy';

	let { data } = $props();
	const t = $derived(copyFor(data.locale).docs);
</script>

<svelte:head>
	<title>{data.q ? `${data.q} · ${t.searchTitle}` : t.searchTitle}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="results">
	<h1>{t.searchTitle}</h1>
	{#if data.q}
		<p class="count" role="status">
			{data.hits.length ? t.searchCount(data.hits.length, data.q) : t.searchNone(data.q)}
		</p>
		<ol lang="en">
			{#each data.hits as hit (hit.href)}
				<li>
					<a href={hit.href}>
						<span class="where">
							{hit.page}{#if hit.heading}<span> › {hit.heading}</span>{/if}
						</span>
						{#if hit.snippet}<span class="snippet">{hit.snippet}</span>{/if}
					</a>
				</li>
			{/each}
		</ol>
	{/if}
</div>

<style>
	.results {
		max-width: 48rem;
	}

	h1 {
		font-size: var(--step-3);
		letter-spacing: -0.03em;
		margin-bottom: 0.5rem;
	}

	.count {
		color: var(--muted);
		margin-bottom: 1.5rem;
	}

	ol {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.75rem;
	}

	a {
		display: grid;
		gap: 0.3rem;
		padding: 0.9rem 1.1rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		text-decoration: none;
		color: var(--ink);
	}

	a:hover {
		border-color: var(--accent);
	}

	.where {
		font-weight: 600;
	}

	.where span {
		font-weight: 400;
		color: var(--muted);
	}

	.snippet {
		font-size: 0.875rem;
		color: var(--muted);
		line-height: 1.55;
	}
</style>
