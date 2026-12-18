<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import type { Block } from './types';

	let { block }: { block: Block } = $props();
</script>

<section class="section cta-section" {...edit(block)}>
	<div class="wrap">
		<div class="card cta">
			<h2 class="section-title" {...edit(block, 'title')}>{block.title}</h2>
			{#if block.text}<p class="standfirst" {...edit(block, 'text')}>{block.text}</p>{/if}
			{#if block.primary_label || block.secondary_label}
				<div class="actions">
					{#if block.primary_label}
						<a class="button primary" href={block.primary_link} {...edit(block, 'primary_label')}>
							{block.primary_label}
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
							</svg>
						</a>
					{/if}
					{#if block.secondary_label}
						<a class="button quiet" href={block.secondary_link} {...edit(block, 'secondary_label')}>
							{block.secondary_label}
						</a>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</section>

<style>
	/* The page's last word: the footer's margin is enough below it */
	.cta-section {
		padding-bottom: 0;
	}

	.cta {
		position: relative;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding: 3rem 1.5rem;
	}

	@media (min-width: 48rem) {
		.cta {
			padding: 4.5rem 3rem;
		}
	}

	.cta::before {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(ellipse 50% 80% at 50% 120%, var(--subtle) 0%, transparent 70%);
	}

	.cta > * {
		position: relative;
	}

	.standfirst {
		margin-top: 1rem;
		max-width: 36rem;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem;
		margin-top: 2rem;
	}

	svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
