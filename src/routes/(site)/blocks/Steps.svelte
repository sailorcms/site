<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import type { Block } from './types';

	let { block }: { block: Block } = $props();
</script>

<section class="section" {...edit(block)}>
	<div class="wrap">
		<header class="section-head center">
			{#if block.eyebrow}<p class="eyebrow" {...edit(block, 'eyebrow')}>{block.eyebrow}</p>{/if}
			<h2 class="section-title" {...edit(block, 'title')}>{block.title}</h2>
		</header>

		{#if block.steps?.length}
			<ol class="steps">
				{#each block.steps as step, i (step.id ?? i)}
					<li class="card step" {...edit(step)}>
						<span class="step-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
						<h3 {...edit(step, 'title')}>{step.title}</h3>
						{#if step.text}<p {...edit(step, 'text')}>{step.text}</p>{/if}
					</li>
				{/each}
			</ol>
		{/if}

		{#if block.samples?.length}
			<div class="samples">
				{#each block.samples as sample, i (sample.id ?? i)}
					<figure class="code" {...edit(sample)}>
						{#if sample.caption}
							<figcaption class="code-bar">
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path
										d="M14 2v4a2 2 0 0 0 2 2h4"
									/><path d="m10 13-2 2 2 2" /><path d="m14 17 2-2-2-2" />
								</svg>
								<span {...edit(sample, 'caption')}>{sample.caption}</span>
							</figcaption>
						{/if}
						<pre {...edit(sample, 'code')}><code
								>{#if sample.codeHtml}{@html sample.codeHtml}{:else}{sample.code}{/if}</code
							></pre>
					</figure>
				{/each}
			</div>
		{/if}
	</div>
</section>

<style>
	.steps {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1rem;
	}

	@media (min-width: 48rem) {
		.steps {
			grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		}
	}

	.step {
		padding: 1.5rem;
	}

	.step-no {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2rem;
		height: 2rem;
		margin-bottom: 1rem;
		border-radius: 9999px;
		border: 1px solid var(--line);
		background: var(--subtle);
		font: 600 0.8125rem/1 var(--mono);
	}

	h3 {
		font-size: 1rem;
	}

	.step p {
		margin-top: 0.375rem;
		font-size: 0.9rem;
		line-height: 1.6;
		color: var(--muted);
	}

	.samples {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1rem;
		margin-top: 1.5rem;
	}

	@media (min-width: 64rem) {
		.samples {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
