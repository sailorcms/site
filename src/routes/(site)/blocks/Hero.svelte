<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import { getImage } from 'sailorcms/utils/files/index';
	import { files } from './files';
	import type { Block } from './types';

	let {
		block,
		heading = 'h2',
		fallbackTitle = ''
	}: { block: Block; heading?: 'h1' | 'h2'; fallbackTitle?: string } = $props();

	const background = $derived(files(block.background_image)[0]);
	const image = $derived(
		background
			? getImage(background, { widths: [1920], aspectRatio: 16 / 9, quality: 90, format: 'webp' })
					.src
			: ''
	);
</script>

<!-- A click on the hero outside its text picks the background image -->
<section
	class={['hero', image && 'has-image']}
	style:--image={image ? `url('${image}')` : undefined}
	{...edit(block)}
	{...edit(block, 'background_image')}
>
	<div class="wrap hero-inner">
		<svelte:element
			this={heading}
			class="hero-title"
			{...edit(block, 'title', { placeholder: fallbackTitle })}
		>
			{block.title || fallbackTitle}
		</svelte:element>
		{#if block.subtitle}<p class="hero-subtitle" {...edit(block, 'subtitle')}>
				{@html block.subtitle}
			</p>{/if}
		{#if block.content}<div class="prose hero-body" {...edit(block, 'content')}>
				{@html block.content}
			</div>{/if}
	</div>
</section>

<style>
	/* On the page's colours, or over its image with the harbour's navy behind the words */
	.hero {
		padding-block: clamp(3.5rem, 10vw, 7rem) clamp(2.5rem, 6vw, 4rem);
		border-bottom: 1px solid var(--line);
	}

	.hero.has-image {
		--ink: #f4f8fb;
		--muted: #d3e1ea;
		color: var(--ink);
		padding-block: clamp(6rem, 16vw, 11rem) clamp(2.5rem, 6vw, 4rem);
		background:
			linear-gradient(to top, rgb(19 40 61 / 0.88), rgb(19 40 61 / 0.25) 70%),
			var(--image) center / cover;
		border-bottom: 0;
	}

	.hero-inner {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.hero-title {
		font-size: var(--step-hero);
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1;
		max-width: 16ch;
	}

	.hero-subtitle {
		font-size: var(--step-1);
		color: var(--muted);
		max-width: var(--read);
	}

	.hero-body {
		color: var(--muted);
	}
</style>
