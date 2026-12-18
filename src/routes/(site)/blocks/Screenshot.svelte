<script lang="ts">
	import { imageLoading } from 'sailorcms/utils/audience';
	import { edit } from 'sailorcms/utils/edit';
	import Picture from './Picture.svelte';
	import { files } from './files';
	import type { Block } from './types';

	let { block }: { block: Block } = $props();

	const file = $derived(files(block.image)[0]);
	const dark = $derived(files(block.image_dark)[0] ?? null);
</script>

<section class="shot" {...edit(block)}>
	<figure class="wrap">
		{#if file}
			<div class="frame" {...edit(block, 'image')}>
				<!-- Lazy when it's for one side, so the hidden one never loads; else eager, near the top -->
				<Picture
					light={file}
					{dark}
					alt={block.alt || file.alt || ''}
					loading={imageLoading(block) ?? 'eager'}
				/>
			</div>
		{/if}
		{#if block.caption}
			<figcaption class="meta" {...edit(block, 'caption')}>{block.caption}</figcaption>
		{/if}
	</figure>
</section>

<style>
	.shot {
		padding-bottom: 4.5rem;
	}

	figure {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.frame {
		padding: 0.5rem;
		border-radius: calc(var(--radius) + 8px);
		background: color-mix(in oklab, var(--subtle) 60%, transparent);
		border: 1px solid var(--line);
		box-shadow: var(--shadow-xl);
	}

	.frame :global(img) {
		width: 100%;
		border-radius: var(--radius);
		border: 1px solid var(--line);
		background: var(--subtle);
	}

	figcaption {
		max-width: var(--read);
		margin-inline: auto;
		text-align: center;
		font-size: 0.875rem;
	}
</style>
