<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import type { Block } from './types';

	let { block }: { block: Block } = $props();

	/** `npx sailor db:update` → the prefix dimmed, the command itself bold. */
	function split(command: string) {
		const match = /^(npx \S+ )(.*)$/.exec(command);
		return match ? { prefix: match[1], rest: match[2] } : { prefix: '', rest: command };
	}
</script>

<section class="section" {...edit(block)}>
	<div class="wrap commands-block">
		<div class="copy">
			{#if block.eyebrow}<p class="eyebrow" {...edit(block, 'eyebrow')}>{block.eyebrow}</p>{/if}
			<h2 class="section-title" {...edit(block, 'title')}>{block.title}</h2>
			{#if block.text}
				<div class="standfirst inline-code" {...edit(block, 'text')}>{@html block.text}</div>
			{/if}
			{#if block.footnote}
				<div class="footnote" {...edit(block, 'footnote')}>{@html block.footnote}</div>
			{/if}
		</div>
		{#if block.commands?.length}
			<div class="card commands">
				<div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>
				<dl>
					{#each block.commands as item, i (item.id ?? i)}
						{@const parts = split(item.command ?? '')}
						<div {...edit(item)}>
							<dt {...edit(item, 'command')}>
								<code><span class="prefix">{parts.prefix}</span>{parts.rest}</code>
							</dt>
							{#if item.description}<dd {...edit(item, 'description')}>
									{item.description}
								</dd>{/if}
						</div>
					{/each}
				</dl>
			</div>
		{/if}
	</div>
</section>

<style>
	.commands-block {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 2.5rem;
		align-items: start;
	}

	@media (min-width: 64rem) {
		.commands-block {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
			gap: 4rem;
		}
		.copy {
			position: sticky;
			top: 6rem;
		}
	}

	.copy {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.copy .standfirst {
		margin-top: 0.25rem;
	}

	.footnote {
		margin-top: 0.75rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
		font-size: var(--step--1);
		line-height: 1.7;
		color: var(--muted);
	}

	.footnote :global(a) {
		color: var(--ink);
		font-weight: 500;
		text-decoration-color: color-mix(in oklab, var(--ink) 25%, transparent);
		text-underline-offset: 3px;
	}

	.footnote :global(a:hover) {
		text-decoration-color: currentColor;
	}

	.commands {
		overflow: hidden;
	}

	.bar {
		display: flex;
		gap: 0.375rem;
		padding: 0.875rem 1.25rem;
		border-bottom: 1px solid var(--line);
		background: color-mix(in oklab, var(--subtle) 50%, var(--surface));
	}

	.bar i {
		width: 0.625rem;
		height: 0.625rem;
		border-radius: 9999px;
		background: var(--line);
	}

	dl > div {
		display: grid;
		gap: 0.25rem;
		padding: 1rem 1.25rem;
		border-top: 1px solid var(--line);
	}

	dl > div:first-child {
		border-top: 0;
	}

	@media (min-width: 40rem) {
		dl > div {
			grid-template-columns: 15rem 1fr;
			gap: 1.5rem;
			align-items: baseline;
		}
	}

	code {
		display: block;
		overflow-x: auto;
		white-space: nowrap;
		font-size: 0.8125rem;
		font-weight: 500;
	}

	.prefix {
		color: var(--muted);
		font-weight: 400;
	}

	dd {
		margin: 0;
		font-size: 0.875rem;
		color: var(--muted);
	}
</style>
