<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import type { Block } from './types';

	let { block }: { block: Block } = $props();
</script>

<section class="section" id="features" {...edit(block)}>
	<div class="wrap">
		<header class="section-head center">
			{#if block.eyebrow}<p class="eyebrow" {...edit(block, 'eyebrow')}>{block.eyebrow}</p>{/if}
			<h2 class="section-title" {...edit(block, 'title')}>{block.title}</h2>
			{#if block.subtitle}<p class="standfirst" {...edit(block, 'subtitle')}>
					{block.subtitle}
				</p>{/if}
		</header>
		<!-- Each feature is a row of the block's array, edited in place like the block -->
		<ul class="features">
			{#each block.features ?? [] as feature, i (feature.id ?? i)}
				<li {...edit(feature)}>
					<h3 {...edit(feature, 'title')}>{feature.title}</h3>
					{#if feature.subtitle}<p class="subtitle" {...edit(feature, 'subtitle')}>
							{feature.subtitle}
						</p>{/if}
					<p {...edit(feature, 'content')}>{feature.content}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	/* One bordered grid; the 1px gaps show the border colour between cells */
	.features {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1px;
		overflow: hidden;
		border: 1px solid var(--line);
		border-radius: calc(var(--radius) + 4px);
		background: var(--line);
	}

	@media (min-width: 40rem) {
		.features {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 64rem) {
		.features {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	li {
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
		padding: 1.75rem;
		background: var(--surface);
		transition: background-color 0.15s;
	}

	li:hover {
		background: color-mix(in oklab, var(--subtle) 40%, var(--surface));
	}

	h3 {
		font-size: 1rem;
	}

	p {
		font-size: 0.9rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.subtitle {
		font-weight: 500;
		color: var(--ink);
	}
</style>
