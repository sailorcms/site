<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import type { Block } from './types';

	let { block }: { block: Block } = $props();
</script>

<article class="card highlight" {...edit(block)}>
	{#if block.eyebrow}<p class="eyebrow" {...edit(block, 'eyebrow')}>{block.eyebrow}</p>{/if}
	<h2 {...edit(block, 'title')}>{block.title}</h2>
	{#if block.text}
		<!-- Rich text from the editor -->
		<div class="text inline-code" {...edit(block, 'text')}>{@html block.text}</div>
	{/if}
	{#if block.code}
		<!-- Coloured on the server; plain until then -->
		<pre class="code-block" {...edit(block, 'code')}><code
				>{#if block.codeHtml}{@html block.codeHtml}{:else}{block.code}{/if}</code
			></pre>
	{/if}
	{#if block.link_label && block.link}
		<div class="foot">
			<a class="more" href={block.link} {...edit(block, 'link_label')}>{block.link_label}</a>
		</div>
	{/if}
</article>

<style>
	.highlight {
		display: flex;
		flex-direction: column;
		min-width: 0;
		padding: 1.75rem;
	}

	@media (min-width: 40rem) {
		.highlight {
			padding: 2rem;
		}
	}

	h2 {
		margin-top: 0.75rem;
		font-size: var(--step-2);
		line-height: 1.2;
		letter-spacing: -0.03em;
	}

	.text {
		margin-top: 0.75rem;
		color: var(--muted);
		font-size: 0.9375rem;
		line-height: 1.65;
	}

	.code-block {
		margin-top: 1.5rem;
	}

	.foot {
		margin-top: auto;
		padding-top: 1.5rem;
	}
</style>
