<script lang="ts">
	/**
	 * The "For developers" toggle: off shows the business side, on the developer
	 * side. Switching is instant and local (see switch-state.svelte.ts); the
	 * link underneath is there for middle-clicks, copying and no JavaScript.
	 *
	 * Each side's intro has a toggle showing that side; only the visible one is
	 * seen. They're `tracked`: they tell the header when they scroll out of
	 * view, and the header shows a `compact` copy.
	 */
	import { untrack } from 'svelte';
	import { audienceHref } from 'sailorcms/utils/audience';
	import type { Audience } from '../audience';
	import { audienceSwitch, setAudience } from '../switch-state.svelte';

	let {
		audience,
		labels,
		tracked = false,
		compact = false,
		toTop = false
	}: {
		audience: Audience;
		labels: { toggle: string };
		/** Report to the header whether this toggle is on screen */
		tracked?: boolean;
		/** Smaller, and just the icon and the switch on phones */
		compact?: boolean;
		/** Start the other side at the top, not where the visitor was */
		toTop?: boolean;
	} = $props();

	let element = $state<HTMLElement>();
	const on = $derived(audience === 'developers');
	const next = $derived<Audience>(on ? 'business' : 'developers');

	$effect(() => {
		if (!tracked || !element) return;
		// Counted without reading the count here, or the effect would re-run itself
		untrack(() => audienceSwitch.present++);
		const observer = new IntersectionObserver(
			([entry]) => {
				// The other side's toggle is hidden: it has no say
				if (entry.boundingClientRect.height === 0) return;
				// Gone under the header, not still waiting below the fold. Compared
				// with the observed area's top (the header's bottom edge), since the
				// toggle leaves while it's still a few pixels inside the window.
				const top = entry.rootBounds?.top ?? 0;
				audienceSwitch.offscreen = !entry.isIntersecting && entry.boundingClientRect.top < top;
			},
			// The sticky header covers the top 3.5rem
			{ rootMargin: '-56px 0px 0px 0px' }
		);
		observer.observe(element);
		return () => {
			observer.disconnect();
			untrack(() => {
				audienceSwitch.present--;
				if (!audienceSwitch.present) audienceSwitch.offscreen = false;
			});
		};
	});

	function onclick(event: MouseEvent) {
		// A new tab or window gets the plain link
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
		event.preventDefault();
		setAudience(next, { toTop });
	}

	/** Space toggles a switch; a link only answers to Enter on its own. */
	function onkeydown(event: KeyboardEvent) {
		if (event.key === ' ') {
			event.preventDefault();
			setAudience(next, { toTop });
		}
	}
</script>

<a
	bind:this={element}
	class={['toggle', compact && 'compact', on && 'on']}
	style:view-transition-name={tracked
		? 'audience-toggle'
		: compact
			? 'audience-toggle-header'
			: undefined}
	href={audienceHref(next)}
	role="switch"
	aria-checked={on}
	title={compact ? labels.toggle : undefined}
	{onclick}
	{onkeydown}
>
	<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
		<path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" />
	</svg>
	<span class="text">{labels.toggle}</span>
	<span class="track" aria-hidden="true"><span class="knob"></span></span>
</a>

<style>
	.toggle {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.4rem 0.5rem 0.4rem 0.9rem;
		border: 1px solid var(--line);
		border-radius: 9999px;
		background: var(--mist);
		box-shadow: var(--shadow-xs);
		color: var(--muted);
		font-size: 0.875rem;
		font-weight: 500;
		text-decoration: none;
		white-space: nowrap;
		transition:
			color 0.2s,
			border-color 0.2s;
	}

	.toggle:hover,
	.toggle.on {
		color: var(--ink);
	}

	.toggle.on {
		border-color: color-mix(in oklab, var(--accent) 45%, var(--line));
	}

	.icon {
		width: 0.95rem;
		height: 0.95rem;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.on .icon {
		color: var(--accent);
	}

	/* The switch: a track with a knob that slides over when on */
	.track {
		position: relative;
		flex: none;
		width: 2.25rem;
		height: 1.25rem;
		border-radius: 9999px;
		background: var(--line);
		transition: background-color 0.25s ease;
	}

	.on .track {
		background: var(--accent);
	}

	.knob {
		position: absolute;
		top: 2px;
		left: 2px;
		width: calc(1.25rem - 4px);
		height: calc(1.25rem - 4px);
		border-radius: 9999px;
		background: #fff;
		box-shadow: var(--shadow-sm);
		transition: transform 0.3s cubic-bezier(0.3, 0.7, 0.2, 1);
	}

	.on .knob {
		transform: translateX(1rem);
	}

	/* The header's copy: slimmer, and just the icon and the switch on phones */
	.compact {
		gap: 0.5rem;
		padding: 0.25rem 0.3rem 0.25rem 0.7rem;
		font-size: 0.8125rem;
	}

	.compact .track {
		width: 1.9rem;
		height: 1.05rem;
	}

	.compact .knob {
		width: calc(1.05rem - 4px);
		height: calc(1.05rem - 4px);
	}

	.compact.on .knob {
		transform: translateX(0.85rem);
	}

	@media (max-width: 40rem) {
		.compact .text {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	}
</style>
