<script lang="ts">
	/**
	 * An image with an optional dark-mode twin: devices set to dark get the dark
	 * one. Both come from the media library through getImage, so they're resized
	 * and served as WebP.
	 */
	import type { HTMLImgAttributes } from 'svelte/elements';
	import { getImage } from 'sailorcms/utils/files/index';
	import type { SiteFile } from './files';

	let {
		light,
		dark = null,
		alt,
		widths = [800, 1400, 2000],
		sizes = '(max-width: 75rem) 100vw, 75rem',
		loading = 'lazy',
		...rest
	}: {
		light: SiteFile;
		dark?: SiteFile | null;
		alt: string;
		widths?: number[];
		sizes?: string;
		loading?: 'lazy' | 'eager';
	} & Omit<HTMLImgAttributes, 'src' | 'srcset' | 'sizes' | 'alt' | 'loading'> = $props();

	const options = $derived({ widths, quality: 85, format: 'webp' as const, sizes });
	const img = $derived(getImage(light, options));
	const darkImg = $derived(dark ? getImage(dark, options) : null);
</script>

<picture>
	{#if darkImg}
		<source media="(prefers-color-scheme: dark)" srcset={darkImg.srcset} {sizes} />
	{/if}
	<img src={img.src} srcset={img.srcset} {sizes} {alt} {loading} decoding="async" {...rest} />
</picture>

<style>
	picture {
		display: contents;
	}
</style>
