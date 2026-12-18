<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import { getImage } from 'sailorcms/utils/files/index';
	import { files } from './files';
	import type { Block } from './types';

	let { block }: { block: Block } = $props();

	const images = $derived(files(block.image));
</script>

<section
	class={['wrap media-text block', block.image_position === 'right' && 'image-right']}
	{...edit(block)}
>
	{#if images.length}
		<div class="media" {...edit(block, 'image')}>
			{#each images as image, n (image.id ?? n)}
				{@const img = getImage(image, {
					widths: [600, 1200],
					aspectRatio: 3 / 2,
					quality: 90,
					format: 'webp',
					sizes: '(max-width: 1024px) 100vw, 50vw'
				})}
				<img
					src={img.src}
					srcset={img.srcset}
					sizes={img.sizes}
					alt={image.alt || ''}
					loading="lazy"
				/>
			{/each}
		</div>
	{/if}
	<div class="media-copy">
		{#if block.title}<h2 class="block-title" {...edit(block, 'title')}>{block.title}</h2>{/if}
		{#if block.subtitle}<p class="standfirst" {...edit(block, 'subtitle')}>{block.subtitle}</p>{/if}
		{#if block.content}<div class="prose" {...edit(block, 'content')}>
				{@html block.content}
			</div>{/if}
	</div>
</section>

<style>
	.media-text {
		display: grid;
		gap: 2rem;
		align-items: center;
	}

	@media (min-width: 60rem) {
		.media-text {
			grid-template-columns: 1fr 1fr;
			gap: 4rem;
		}
	}

	.image-right .media {
		order: 1;
	}

	.media,
	.media-copy {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.media img {
		width: 100%;
		border-radius: 0.6rem;
	}
</style>
