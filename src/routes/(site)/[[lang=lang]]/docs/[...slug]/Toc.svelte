<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { slide } from 'svelte/transition';

	type Heading = { id: string; text: string; depth: 2 | 3 };
	let { headings, title }: { headings: Heading[]; title: string } = $props();

	// The section being read: the last heading above this line, in pixels from
	// the top. Headings land at 5rem when clicked (their scroll-margin), so the
	// line sits a little below that.
	const FOCUS = 140;

	let activeId = $state('');
	let nav = $state<HTMLElement>();
	let aside = $state<HTMLElement>();

	// A long page shows its sections, and the sub-headings of the one being read
	const LONG = 12;
	const sectionOf = $derived.by(() => {
		const map = new Map<string, string>();
		let section = '';
		for (const h of headings) {
			if (h.depth === 2) section = h.id;
			map.set(h.id, section || h.id);
		}
		return map;
	});
	const openSection = $derived(sectionOf.get(activeId) ?? headings[0]?.id);
	const shown = $derived(
		headings.length <= LONG
			? headings
			: headings.filter((h) => h.depth === 2 || sectionOf.get(h.id) === openSection)
	);

	// Keep the lit row in view when the list is taller than the window, without
	// scrolling the page itself
	$effect(() => {
		void activeId;
		if (!aside || !nav || aside.scrollHeight <= aside.clientHeight) return;
		const row = nav.querySelector<HTMLElement>('a.active');
		if (!row) return;
		const top = row.offsetTop + nav.offsetTop;
		if (top < aside.scrollTop + 40 || top > aside.scrollTop + aside.clientHeight - 60)
			aside.scrollTo({ top: top - aside.clientHeight / 3, behavior: 'smooth' });
	});

	// While a click scrolls smoothly, the clicked heading stays active
	let clicked = false;
	let clickTimer: ReturnType<typeof setTimeout> | undefined;

	function syncActive() {
		if (clicked) return;
		const els = headings
			.map((h) => document.getElementById(h.id))
			.filter((el): el is HTMLElement => !!el);
		if (!els.length) return;
		const root = document.documentElement;
		if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) {
			activeId = els[els.length - 1].id; // the last ones can't reach the line
			return;
		}
		let current = els[0].id;
		for (const el of els) if (el.getBoundingClientRect().top - 1 <= FOCUS) current = el.id;
		activeId = current;
	}

	let frame = 0;
	function onScroll() {
		if (!frame)
			frame = requestAnimationFrame(() => {
				frame = 0;
				syncActive();
			});
	}

	function onScrollEnd() {
		clicked = false;
		clearTimeout(clickTimer);
	}

	function choose(id: string) {
		activeId = id;
		clicked = true;
		clearTimeout(clickTimer);
		clickTimer = setTimeout(onScrollEnd, 1200); // in case scrollend never fires
	}

	afterNavigate(() => {
		clicked = false;
		syncActive();
	});

	// The rail: a line beside the list that steps in for sub-headings, and a lit
	// segment that slides along it to the section being read.
	const X_OUT = 1;
	const X_IN = 13;
	const R = 5;
	const ARC = (Math.PI / 2) * R;

	let size = $state(0); // bumps when the list is resized or fonts load
	let rail = $state({ height: 0, d: '', dash: '0 9999', offset: 0 });

	$effect(() => {
		if (!nav) return;
		const observer = new ResizeObserver(() => size++);
		observer.observe(nav);
		return () => observer.disconnect();
	});

	$effect(() => {
		void size;
		void headings;
		const current = activeId;
		if (!nav) return;
		const box = nav.getBoundingClientRect();
		const rows = [...nav.querySelectorAll('a')].map((a) => {
			const r = a.getBoundingClientRect();
			return {
				id: a.dataset.id,
				top: r.top - box.top,
				bottom: r.bottom - box.top,
				x: a.dataset.depth === '3' ? X_IN : X_OUT
			};
		});
		if (!rows.length) return;

		// Walk down the rows, keeping the length of the line so far so the lit
		// segment can be placed on it
		let x = rows[0].x;
		let y = rows[0].top + 2;
		let length = 0;
		let d = `M ${x} ${y}`;
		const at = new Map<string | undefined, number>();

		rows.forEach((row, i) => {
			at.set(row.id, length + (row.top + row.bottom) / 2 - y);
			const next = rows[i + 1];
			if (!next || next.x === x) return;
			const turn = (row.bottom + next.top) / 2;
			const right = next.x > x;
			const s = right ? 0 : 1; // which way each corner bends
			d +=
				` L ${x} ${turn - R}` +
				` A ${R} ${R} 0 0 ${s} ${x + (right ? R : -R)} ${turn}` +
				` L ${next.x + (right ? -R : R)} ${turn}` +
				` A ${R} ${R} 0 0 ${1 - s} ${next.x} ${turn + R}`;
			length += turn - R - y + ARC + Math.abs(next.x - x) - 2 * R + ARC;
			x = next.x;
			y = turn + R;
		});
		const last = rows[rows.length - 1];
		d += ` L ${x} ${last.bottom - 2}`;

		const lit = rows.find((r) => r.id === current) ?? rows[0];
		const segment = Math.max(lit.bottom - lit.top - 6, 8);
		rail = {
			height: box.height,
			d,
			dash: `${segment} 9999`,
			offset: -((at.get(lit.id) ?? 0) - segment / 2)
		};
	});
</script>

<svelte:window onscroll={onScroll} onresize={onScroll} onscrollend={onScrollEnd} />

<aside class="toc" aria-labelledby="toc-title" bind:this={aside}>
	<p id="toc-title" class="toc-title">{title}</p>
	<nav bind:this={nav}>
		<svg class="rail" width="20" height={rail.height} fill="none" aria-hidden="true">
			<path class="track" d={rail.d} />
			<path class="lit" d={rail.d} stroke-dasharray={rail.dash} stroke-dashoffset={rail.offset} />
		</svg>
		<ul>
			{#each shown as heading (heading.id)}
				<li transition:slide={{ duration: 200 }}>
					<a
						href="#{heading.id}"
						data-id={heading.id}
						data-depth={heading.depth}
						class:active={activeId === heading.id}
						aria-current={activeId === heading.id ? 'location' : undefined}
						onclick={() => choose(heading.id)}
					>
						{heading.text}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</aside>

<style>
	.toc {
		display: none;
	}

	@media (min-width: 80rem) {
		.toc {
			display: block;
			position: sticky;
			top: 5rem;
			align-self: start;
			max-height: calc(100dvh - 6rem);
			overflow-y: auto;
		}
	}

	.toc-title {
		font-size: 0.8125rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
	}

	nav {
		position: relative;
	}

	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	a {
		display: block;
		padding: 0.25rem 0 0.25rem 1rem;
		font-size: 0.8125rem;
		line-height: 1.4;
		color: var(--muted);
		text-decoration: none;
		transition: color 0.3s ease;
	}

	a[data-depth='3'] {
		padding-left: 1.75rem;
	}

	a:hover {
		color: var(--ink);
	}

	a.active {
		color: var(--accent);
	}

	.rail {
		position: absolute;
		left: 0;
		top: 0;
		overflow: visible;
		pointer-events: none;
	}

	.track {
		stroke: var(--line);
		stroke-width: 1.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.lit {
		stroke: var(--accent);
		stroke-width: 2.5;
		stroke-linecap: round;
		stroke-linejoin: round;
		filter: drop-shadow(0 0 4px color-mix(in oklab, var(--accent) 70%, transparent));
		transition:
			stroke-dashoffset 0.5s cubic-bezier(0.34, 1.4, 0.5, 1),
			stroke-dasharray 0.5s cubic-bezier(0.34, 1.4, 0.5, 1);
	}

	@media (prefers-reduced-motion: reduce) {
		.lit {
			transition: none;
		}
	}
</style>
