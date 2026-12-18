<script lang="ts">
	/**
	 * A tour of the admin: pick a stop, see its screenshot. The screenshots
	 * sit on top of each other and crossfade; each has an optional dark twin
	 * for visitors in dark mode. A tour whose stops have code is always shown
	 * large, with each stop's code on its screenshot's corner; a stop with code
	 * and no screenshot shows the code in its place.
	 *
	 * On wide screens the screenshot opens up to the page's width, with the
	 * stops moving below it. Click again or press Esc to close it. Not in edit
	 * mode, where a click on the screenshot picks a new one.
	 */
	import { edit } from 'sailorcms/utils/edit';
	import { expanded, matches, toggleExpanded } from './expand.svelte';
	import { stopIcons } from './icons';
	import Picture from './Picture.svelte';
	import { files } from './files';
	import type { Block } from './types';

	let { block, labels }: { block: Block; labels: { expand: string; collapse: string } } = $props();

	const stops = $derived(
		(block.stops ?? [])
			.map((stop: Block) => ({
				stop,
				light: files(stop.image)[0],
				dark: files(stop.image_dark)[0] ?? null
			}))
			.filter((entry: { stop: Block; light?: unknown }) => entry.light || entry.stop.code)
	);

	let active = $state(0);
	const id = $derived(`tour-${block.id ?? 'block'}`);
	const tabs: HTMLButtonElement[] = $state([]);

	// Side by side from 64rem; narrower, the screenshot already has the full width
	const wide = matches('(min-width: 64rem)');
	// A tour with code is always shown large: the screenshot at full width
	// with its code on the corner, the stops in a row above
	const paired = $derived(stops.some((entry: { stop: Block }) => entry.stop.code));
	const canExpand = $derived(wide.value && !block._edit && !paired);
	const open = $derived(paired || (canExpand && expanded.id === id));
	let frame = $state<HTMLElement>();

	// Closed when the window gets too narrow for it
	$effect(() => {
		if (!canExpand && expanded.id === id) expanded.id = null;
	});

	function toggle() {
		toggleExpanded(id, () => {
			if (expanded.id !== id || !frame) return;
			// Bring the opened screenshot into view, clear of the sticky header
			const top = frame.getBoundingClientRect().top;
			if (top < 72 || top > window.innerHeight / 3)
				window.scrollTo({ top: window.scrollY + top - 88, behavior: 'instant' });
		});
	}

	function onZoomKey(event: KeyboardEvent) {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			toggle();
		}
	}

	function onWindowKey(event: KeyboardEvent) {
		if (open && event.key === 'Escape') toggleExpanded(null);
	}

	// The open one asks for a bigger file; the others keep the size they had
	const sizesFor = (i: number) =>
		open && i === active ? '(max-width: 75rem) 100vw, 75rem' : '(max-width: 64rem) 100vw, 48rem';

	/** Arrow keys move between the tabs, as in any tab list. */
	function onkeydown(event: KeyboardEvent) {
		const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
		if (!step) return;
		event.preventDefault();
		active = (active + step + stops.length) % stops.length;
		tabs[active]?.focus();
	}
</script>

<svelte:window onkeydown={onWindowKey} />

{#if stops.length}
	<section class="section" {...edit(block)}>
		<div class="wrap">
			<header class="section-head center">
				{#if block.eyebrow}<p class="eyebrow" {...edit(block, 'eyebrow')}>{block.eyebrow}</p>{/if}
				<h2 class="section-title" {...edit(block, 'title')}>{block.title}</h2>
				{#if block.text}<p class="standfirst" {...edit(block, 'text')}>{block.text}</p>{/if}
			</header>

			<div class={['tour', open && 'open']}>
				<ol
					class="stops"
					role="tablist"
					aria-orientation={open ? 'horizontal' : 'vertical'}
					style:view-transition-name={canExpand ? `${id}-stops` : undefined}
				>
					{#each stops as { stop }, i (stop.id ?? i)}
						<li class:active={i === active}>
							<button
								bind:this={tabs[i]}
								type="button"
								role="tab"
								id="{id}-tab-{i}"
								aria-selected={i === active}
								aria-controls="{id}-panel"
								tabindex={i === active ? 0 : -1}
								onclick={() => (active = i)}
								{onkeydown}
							>
								<span class="label">
									{#if stop.icon && stop.icon in stopIcons}
										{@const Icon = stopIcons[stop.icon as keyof typeof stopIcons]}
										<Icon class="stop-icon" aria-hidden="true" />
									{/if}
									{stop.label}
								</span>
								<span class="title">{stop.title}</span>
							</button>
							{#if stop.text}
								<div class="text" aria-hidden={i !== active}>
									<p {...edit(stop, 'text')}>{stop.text}</p>
								</div>
							{/if}
						</li>
					{/each}
				</ol>

				<div
					class="frame"
					id="{id}-panel"
					role="tabpanel"
					aria-labelledby="{id}-tab-{active}"
					bind:this={frame}
					style:view-transition-name={canExpand ? `${id}-frame` : undefined}
				>
					<!-- A button to open it up, only where there's room to grow -->
					<!-- svelte-ignore a11y_no_noninteractive_tabindex: the tabindex only comes with role="button" -->
					<div
						class={['zoom', canExpand && 'can-expand']}
						role={canExpand ? 'button' : undefined}
						tabindex={canExpand ? 0 : undefined}
						aria-expanded={canExpand ? open : undefined}
						aria-label={canExpand ? (open ? labels.collapse : labels.expand) : undefined}
						onclick={canExpand ? toggle : undefined}
						onkeydown={canExpand ? onZoomKey : undefined}
					>
						{#each stops as { stop, light, dark }, i (stop.id ?? i)}
							<div class={['shot', i === active && 'shown', !light && 'code-only']}>
								{#if light}
									<div class="picture" {...edit(stop, 'image')}>
										<Picture
											{light}
											{dark}
											alt={stop.alt || light.alt || stop.title}
											sizes={sizesFor(i)}
											widths={[800, 1400, 2000, 2400]}
										/>
									</div>
								{/if}
								{#if stop.code}
									<figure class="code stop-code">
										{#if stop.caption}
											<figcaption class="code-bar">
												<svg viewBox="0 0 24 24" aria-hidden="true">
													<path
														d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
													/><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="m10 13-2 2 2 2" /><path
														d="m14 17 2-2-2-2"
													/>
												</svg>
												<span {...edit(stop, 'caption')}>{stop.caption}</span>
											</figcaption>
										{/if}
										<pre {...edit(stop, 'code')}><code
												>{#if stop.codeHtml}{@html stop.codeHtml}{:else}{stop.code}{/if}</code
											></pre>
									</figure>
								{/if}
							</div>
						{/each}
						{#if canExpand}
							<span class="zoom-icon" aria-hidden="true">
								<svg viewBox="0 0 24 24">
									{#if open}
										<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" />
									{:else}
										<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
									{/if}
								</svg>
							</span>
						{/if}
					</div>
				</div>

				<!-- On phones the active stop's words go under the picture; opened up,
				     its text goes under the row of stops -->
				<div class="caption" aria-live="polite">
					<p class="title">{stops[active]?.stop.title}</p>
					{#if stops[active]?.stop.text}<p class="meta">{stops[active].stop.text}</p>{/if}
				</div>
			</div>
		</div>
	</section>
{/if}

<style>
	.tour {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.25rem;
	}

	@media (min-width: 64rem) {
		.tour {
			grid-template-columns: minmax(0, 1fr) minmax(0, 2.1fr);
			gap: 2.5rem;
			align-items: center;
		}
	}

	/* Phones: a row of labels to swipe through */
	.stops {
		list-style: none;
		padding: 0;
		display: flex;
		gap: 0.5rem;
		overflow-x: auto;
		scrollbar-width: none;
		margin-inline: calc(var(--gutter) * -1);
		padding-inline: var(--gutter);
	}

	button {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		width: 100%;
		padding: 0.45rem 0.9rem;
		border: 1px solid var(--line);
		border-radius: 9999px;
		background: var(--mist);
		color: var(--muted);
		font: inherit;
		text-align: left;
		cursor: pointer;
		transition:
			background-color 0.2s,
			color 0.2s,
			border-color 0.2s;
	}

	.label {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.875rem;
		font-weight: 500;
		white-space: nowrap;
	}

	.label :global(.stop-icon) {
		width: 1em;
		height: 1em;
		flex: none;
		stroke-width: 2;
	}

	.active button {
		color: var(--primary-ink);
		background: var(--primary);
		border-color: var(--primary);
	}

	.stops .title,
	.text {
		display: none;
	}

	.caption {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.caption .title {
		font-weight: 600;
	}

	/* Wide screens: the stops as a list, the active one opened up */
	@media (min-width: 64rem) {
		.stops {
			flex-direction: column;
			gap: 0.25rem;
			margin: 0;
			padding: 0;
			overflow: visible;
		}

		.stops li {
			position: relative;
			padding-left: 1.25rem;
			border-left: 2px solid var(--line);
			transition: border-color 0.2s;
		}

		.stops li.active {
			border-left-color: var(--accent);
		}

		button,
		.active button {
			padding: 0.65rem 0 0.35rem;
			border: 0;
			border-radius: 0;
			background: none;
			color: var(--muted);
		}

		button:hover .title {
			color: var(--ink);
		}

		.active .label :global(.stop-icon) {
			color: var(--accent);
		}

		.label {
			font-size: var(--step--1);
		}

		.stops .title {
			display: block;
			font-size: 1.0625rem;
			font-weight: 600;
			line-height: 1.3;
			color: var(--muted);
			transition: color 0.2s;
		}

		.active .title {
			color: var(--ink);
		}

		/* The active stop's text opens smoothly */
		.text {
			display: grid;
			grid-template-rows: 0fr;
			transition: grid-template-rows 0.3s ease;
		}

		.active .text {
			grid-template-rows: 1fr;
		}

		.text p {
			overflow: hidden;
			font-size: 0.9375rem;
			line-height: 1.6;
			color: var(--muted);
		}

		.active .text p {
			padding-bottom: 0.65rem;
		}

		.caption {
			display: none;
		}
	}

	/* The screenshots stacked, the active one on top */
	.frame {
		padding: 0.5rem;
		border-radius: calc(var(--radius) + 8px);
		background: color-mix(in oklab, var(--subtle) 60%, transparent);
		border: 1px solid var(--line);
		box-shadow: var(--shadow-xl);
	}

	.zoom {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		border-radius: var(--radius);
	}

	.shot {
		position: relative;
		min-width: 0;
		grid-area: 1 / 1;
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.35s ease,
			visibility 0s linear 0.35s;
	}

	.shot.shown {
		opacity: 1;
		visibility: visible;
		transition: opacity 0.35s ease;
	}

	/* A stop with only code: the code in the screenshot's place, the same shape */
	.code-only {
		aspect-ratio: 1440 / 1000;
	}

	.code-only .stop-code {
		height: 100%;
	}

	.stop-code {
		display: flex;
		flex-direction: column;
	}

	.stop-code pre {
		flex: 1;
		overflow: auto;
		font-size: 0.75rem;
		line-height: 1.65;
	}

	/* Code with a screenshot: under it on phones, on its corner from 48rem */
	.shot:not(.code-only) .stop-code {
		margin-top: 0.5rem;
	}

	@media (min-width: 48rem) {
		.shot:not(.code-only) .stop-code {
			position: absolute;
			left: -1.25rem;
			bottom: 1.25rem;
			width: min(46rem, 58%);
			max-height: 84%;
			margin: 0;
			box-shadow: var(--shadow-xl);
		}

		/* Long lines wrap on the corner, rather than hide off its edge */
		.shot:not(.code-only) .stop-code pre {
			white-space: pre-wrap;
			overflow-wrap: anywhere;
		}
	}

	.picture :global(img) {
		width: 100%;
		border-radius: var(--radius);
		border: 1px solid var(--line);
		background: var(--subtle);
	}

	/* Opening up: a zoom cursor, and a small icon in the corner on hover */
	.can-expand {
		cursor: zoom-in;
	}

	.open .can-expand {
		cursor: zoom-out;
	}

	.can-expand:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 4px;
	}

	.zoom-icon {
		position: absolute;
		top: 0.75rem;
		right: 0.75rem;
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: calc(var(--radius) - 2px);
		background: color-mix(in oklab, var(--deep) 80%, transparent);
		color: #fff;
		opacity: 0;
		transform: scale(0.9);
		transition:
			opacity 0.2s ease,
			transform 0.2s ease;
		pointer-events: none;
	}

	.zoom-icon svg {
		width: 1rem;
		height: 1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.can-expand:hover .zoom-icon,
	.can-expand:focus-visible .zoom-icon {
		opacity: 1;
		transform: none;
	}

	/* Open: the screenshot takes the width, the stops go in a row below it */
	@media (min-width: 64rem) {
		.tour.open {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.75rem;
		}

		.open .frame {
			order: -1;
		}

		.open .stops {
			display: grid;
			grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
			gap: 0 1.5rem;
			align-items: stretch;
		}

		/* The row stays one line high; the active stop's text goes below it */
		.open .stops .text {
			display: none;
		}

		.open .caption {
			display: block;
			max-width: var(--read);
			padding-left: 1.25rem;
		}

		.open .caption .title {
			display: none;
		}

		.open .caption .meta {
			font-size: 0.9375rem;
			line-height: 1.6;
		}
	}
</style>
