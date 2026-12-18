<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import { getImage } from 'sailorcms/utils/files/index';
	import { files } from './files';
	import type { Block } from './types';

	let { block, emptyText }: { block: Block; emptyText: string } = $props();

	const images = $derived(files(block.images));
</script>

<section class="wrap block" {...edit(block)}>
	{#if block.title}<h2 class="block-title" {...edit(block, 'title')}>{block.title}</h2>{/if}
	{#if images.length}
		<ul class="gallery" {...edit(block, 'images')}>
			{#each images as image, n (image.id ?? n)}
				{@const img = getImage(image, {
					widths: [400, 800],
					aspectRatio: 4 / 3,
					quality: 85,
					format: 'webp',
					sizes: '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
				})}
				<li {...edit(block, 'images', { item: image })}>
					<figure>
						<img
							src={img.src}
							srcset={img.srcset}
							sizes={img.sizes}
							alt={image.alt || ''}
							loading="lazy"
						/>
						{#if image.title}<figcaption>{image.title}</figcaption>{/if}
					</figure>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="empty" {...edit(block, 'images')}>{emptyText}</p>
	{/if}
</section>

<style>
	.gallery {
		list-style: none;
		padding: 0;
		display: grid;
		gap: 1.25rem;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
	}

	figure {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		border-radius: 0.6rem;
	}

	figcaption {
		font-size: var(--step--1);
		color: var(--muted);
	}
</style>
