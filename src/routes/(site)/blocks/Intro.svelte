<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import type { Audience } from '../audience';
	import AudienceSwitch from './AudienceSwitch.svelte';
	import Horizon from './Horizon.svelte';
	import InstallCommand from './InstallCommand.svelte';
	import { lines } from './files';
	import type { Block } from './types';

	type CopyLabels = { idle: string; done: string; label?: string; aria?: string };
	type Switcher = {
		audience: Audience;
		labels: { toggle: string };
	};

	let {
		block,
		heading = 'h1',
		copyLabels,
		switcher = null
	}: {
		block: Block;
		heading?: 'h1' | 'h2';
		copyLabels: CopyLabels;
		/** The Developer / Business switch, on a page with blocks for each side */
		switcher?: Switcher | null;
	} = $props();

	const commands = $derived(lines(block.commands));
	const isGitHub = (href?: string | null) => !!href && href.includes('github.com');
</script>

<section class="intro" {...edit(block)}>
	<div class="wrap intro-inner">
		{#if switcher}
			<AudienceSwitch audience={switcher.audience} labels={switcher.labels} tracked />
		{/if}
		<div class="intro-body">
			{#if block.eyebrow && !switcher}
				<p class="badge" {...edit(block, 'eyebrow')}>
					<span class="badge-mark" aria-hidden="true">
						<svg viewBox="7 3 20 18">
							<path d="M15.5 4.5 C22.5 8.5 25.5 14.5 26 20.5 L15.5 20.5 Z" /><path
								d="M13.5 8 C10.8 11.8 8.6 16.2 8 20.5 L13.5 20.5 Z"
								opacity="0.55"
							/>
						</svg>
					</span>
					{block.eyebrow}
				</p>
			{/if}
			<svelte:element this={heading} class="intro-title" {...edit(block, 'title')}>
				{block.title}
			</svelte:element>
			{#if block.text}<p class="standfirst lead" {...edit(block, 'text')}>{block.text}</p>{/if}
			{#if block.primary_label || block.secondary_label}
				<div class="actions">
					{#if block.primary_label}
						<a class="button primary" href={block.primary_link} {...edit(block, 'primary_label')}>
							{block.primary_label}
							<svg viewBox="0 0 24 24" aria-hidden="true" class="stroke">
								<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
							</svg>
						</a>
					{/if}
					{#if block.secondary_label}
						<a class="button quiet" href={block.secondary_link} {...edit(block, 'secondary_label')}>
							{#if isGitHub(block.secondary_link)}
								<svg viewBox="0 0 24 24" aria-hidden="true" class="fill">
									<path
										d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
									/>
								</svg>
							{/if}
							{block.secondary_label}
						</a>
					{/if}
				</div>
			{/if}
			{#if commands.length}
				<div class="install" {...edit(block, 'commands')}>
					<InstallCommand lines={commands} labels={copyLabels} />
				</div>
			{/if}
			{#if block.note}<p class="meta note" {...edit(block, 'note')}>{block.note}</p>{/if}
		</div>
	</div>
	<Horizon />
</section>

<style>
	.intro {
		padding-top: 4rem;
		overflow: hidden;
	}

	@media (min-width: 48rem) {
		.intro {
			padding-top: 6.5rem;
		}
	}

	.intro-inner,
	.intro-body {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.125rem 0.625rem 0.125rem 0.375rem;
		border: 1px solid var(--line);
		border-radius: 9999px;
		background: var(--mist);
		box-shadow: var(--shadow-xs);
		font-size: 0.75rem;
		font-weight: 500;
		line-height: 1.25rem;
	}

	.badge-mark {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		height: 1.125rem;
		padding: 0 0.4rem;
		border-radius: 9999px;
		background: var(--primary);
		color: var(--primary-ink);
	}

	.badge-mark svg {
		width: 0.7rem;
		height: 0.7rem;
		fill: currentColor;
	}

	.intro-body {
		width: 100%;
	}

	.intro-inner > :global(.toggle) {
		margin-bottom: 0.5rem;
	}

	.intro-title {
		margin-top: 1.5rem;
		max-width: 15ch;
		font-size: var(--step-hero);
		line-height: 1.02;
		letter-spacing: -0.05em;
	}

	.lead {
		margin-top: 1.25rem;
		max-width: 38rem;
		font-size: clamp(1.0625rem, 1rem + 0.3vw, 1.25rem);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem;
		margin-top: 2rem;
	}

	.stroke {
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.fill {
		fill: currentColor;
	}

	.install {
		width: 100%;
		max-width: 34rem;
		margin-top: 2.5rem;
	}

	.note {
		margin-top: 0.875rem;
	}
</style>
