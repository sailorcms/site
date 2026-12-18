<script lang="ts">
	/**
	 * The docs: a menu of sections on the left, the page in the middle. On
	 * phones the menu folds into a button above the page.
	 */
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { copyFor } from '../../copy';

	let { data, children } = $props();
	const t = $derived(copyFor(data.locale).docs);

	const current = (href: string) => page.url.pathname === href;
	const inSection = (section: { href: string; children: { href: string }[] }) =>
		current(section.href) || section.children.some((child) => current(child.href));

	// On phones the menu starts folded once JavaScript runs (without it, it's
	// simply shown), and folds again after a page is picked
	let open = $state(true);
	onMount(() => (open = false));
	afterNavigate(() => (open = false));
</script>

<div class="wrap docs">
	<aside class="docs-side">
		<form class="docs-search" action={data.docsSearch} method="get" role="search">
			<label class="visually-hidden" for="docs-q">{t.searchLabel}</label>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
			</svg>
			<input
				id="docs-q"
				name="q"
				type="search"
				placeholder={t.searchPlaceholder}
				value={page.url.searchParams.get('q') ?? ''}
				autocomplete="off"
			/>
		</form>

		<button
			type="button"
			class="docs-toggle"
			aria-expanded={open}
			aria-controls="docs-nav"
			onclick={() => (open = !open)}
		>
			{t.openMenu}
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
		</button>
		<nav id="docs-nav" class="docs-nav" class:open aria-label={t.menu}>
			<ul>
				{#each data.docsNav as section (section.slug)}
					<li class:open={inSection(section)}>
						<a href={section.href} aria-current={current(section.href) ? 'page' : undefined}>
							{section.title}
						</a>
						{#if section.children.length}
							<ul>
								{#each section.children as child (child.slug)}
									<li>
										<a href={child.href} aria-current={current(child.href) ? 'page' : undefined}>
											{child.title}
										</a>
									</li>
								{/each}
							</ul>
						{/if}
					</li>
				{/each}
			</ul>
		</nav>
	</aside>

	<div class="docs-main">
		{@render children()}
	</div>
</div>

<style>
	.docs {
		display: grid;
		gap: 1.5rem;
		padding-block: 2rem 4rem;
	}

	@media (min-width: 56rem) {
		.docs {
			grid-template-columns: 15rem minmax(0, 1fr);
			gap: 3rem;
			padding-block: 3rem 5rem;
		}

		.docs-side {
			position: sticky;
			top: 5rem;
			align-self: start;
			max-height: calc(100dvh - 6rem);
			overflow-y: auto;
			padding-right: 0.5rem;
		}

		/* Always shown beside the page; the toggle is for phones */
		.docs-toggle {
			display: none !important;
		}

		.docs-nav {
			display: block !important;
		}
	}

	.docs-main {
		min-width: 0;
	}

	.docs-search {
		position: relative;
		margin-bottom: 1rem;
	}

	.docs-search svg {
		position: absolute;
		left: 0.7rem;
		top: 50%;
		translate: 0 -50%;
		width: 1rem;
		height: 1rem;
		fill: none;
		stroke: var(--muted);
		stroke-width: 2;
		stroke-linecap: round;
		pointer-events: none;
	}

	.docs-search input {
		width: 100%;
		font: inherit;
		font-size: 0.875rem;
		color: var(--ink);
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: calc(var(--radius) - 2px);
		padding: 0.45rem 0.75rem 0.45rem 2.1rem;
	}

	.docs-search input:focus-visible {
		outline: none;
		border-color: var(--focus);
		box-shadow: 0 0 0 3px color-mix(in oklab, var(--focus) 25%, transparent);
	}

	.docs-toggle {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		font: inherit;
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--ink);
		padding: 0.5rem 0.75rem;
		border: 1px solid var(--line);
		border-radius: calc(var(--radius) - 2px);
		background: var(--surface);
		cursor: pointer;
	}

	.docs-toggle svg {
		width: 1rem;
		height: 1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		transition: rotate 0.15s;
	}

	.docs-toggle[aria-expanded='true'] svg {
		rotate: 180deg;
	}

	.docs-nav {
		display: none;
		margin-top: 0.75rem;
	}

	.docs-nav.open {
		display: block;
	}

	nav ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	nav > ul {
		display: grid;
		gap: 0.15rem;
	}

	nav a {
		display: block;
		padding: 0.3rem 0.6rem;
		border-radius: calc(var(--radius) - 2px);
		font-size: 0.875rem;
		color: var(--muted);
		text-decoration: none;
	}

	nav a:hover {
		color: var(--ink);
		background: var(--subtle);
	}

	nav > ul > li > a {
		font-weight: 600;
		color: var(--ink);
	}

	nav ul ul {
		margin: 0.15rem 0 0.5rem 0.6rem;
		padding-left: 0.5rem;
		border-left: 1px solid var(--line);
	}

	nav a[aria-current='page'] {
		color: var(--accent);
		background: color-mix(in oklab, var(--accent) 10%, transparent);
		font-weight: 600;
	}

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
