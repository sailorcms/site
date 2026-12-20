<script lang="ts">
	/**
	 * Divint's <div>(int) logo, from divint.no's master file (copied to
	 * src/lib/assets/divint). The letters take the text colour around them, so
	 * it reads in light and dark; the brackets keep Divint's lilac. Sized by
	 * font-size: it is about as tall as a capital. Decorative: the link around
	 * it carries the name.
	 */
	import logo from '#lib/assets/divint/divint-logo.svg?raw';

	const svg = logo
		.replace(/<title>.*?<\/title>/s, '')
		.replace(/ role="img" aria-label="[^"]*"/, '')
		.replace(/ width="[^"]*" height="[^"]*"/, '')
		.replaceAll('fill="#3344ff"', 'fill="currentColor"');
</script>

<span class="divint-logo" aria-hidden="true">{@html svg}</span>

<style>
	.divint-logo {
		display: inline-flex;
		vertical-align: -0.1em;
		line-height: 0;
	}

	.divint-logo :global(svg) {
		display: block;
		height: 0.95em;
		width: auto;
	}
</style>
