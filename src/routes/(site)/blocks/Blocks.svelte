<script lang="ts">
	/**
	 * A page's blocks in order, each in its own layout. Highlights that follow
	 * each other share a row. Used by the front page and every content page.
	 */
	import { blockAttrs } from 'sailorcms/utils/blocks';
	import { sidesOf, type Audience } from '../audience';
	import type { Copy } from '../copy';
	import type { Block } from './types';
	import CallToAction from './CallToAction.svelte';
	import Commands from './Commands.svelte';
	import ContactForm from './ContactForm.svelte';
	import Features from './Features.svelte';
	import Gallery from './Gallery.svelte';
	import Hero from './Hero.svelte';
	import Highlight from './Highlight.svelte';
	import Intro from './Intro.svelte';
	import LatestPosts from './LatestPosts.svelte';
	import MediaText from './MediaText.svelte';
	import RichText from './RichText.svelte';
	import Screenshot from './Screenshot.svelte';
	import Showcase from './Showcase.svelte';
	import Steps from './Steps.svelte';

	type Post = { id: string; slug: string; title: string; excerpt?: string | null };

	let {
		blocks,
		locale,
		t,
		posts = [],
		pageTitle = ''
	}: {
		blocks: Block[];
		locale: string;
		t: Copy;
		posts?: Post[];
		pageTitle?: string;
	} = $props();

	// Every side's blocks are on the page; Sailor's CSS hides the other side's.
	// A page with blocks for one side only gets the Developer / Business switch.
	const split = $derived(blocks.some((block) => sidesOf(block).length === 1));

	// Runs of highlights for the same side become one row; everything else
	// stands alone. A side's first block holds the page's h1.
	// A section right after a side's intro sits under the horizon's waves, so
	// it drops its divider; afterIntro names the sides that holds for.
	type Run = {
		key: string;
		blocks: Block[];
		first: boolean;
		sides: Audience[];
		afterIntro: Audience[];
	};
	const runs = $derived.by(() => {
		const out: Run[] = [];
		const started = new Set<Audience>();
		blocks.forEach((block, i) => {
			const sides = sidesOf(block);
			const last = out.at(-1);
			if (
				block.blockType === 'highlight' &&
				last?.blocks[0].blockType === 'highlight' &&
				last.sides.join() === sides.join()
			) {
				last.blocks.push(block);
				return;
			}
			const first = sides.some((side) => !started.has(side));
			sides.forEach((side) => started.add(side));
			out.push({
				key: block.id ?? `${block.blockType}-${i}`,
				blocks: [block],
				first,
				sides,
				afterIntro: []
			});
		});
		const waiting = new Set<Audience>();
		for (const run of out) {
			if (run.blocks[0].blockType === 'intro') {
				run.sides.forEach((side) => waiting.add(side));
				continue;
			}
			run.afterIntro = run.sides.filter((side) => waiting.has(side));
			run.afterIntro.forEach((side) => waiting.delete(side));
		}
		return out;
	});

	/** The switch in a side's intro shows that side. */
	const switcherFor = (run: Run) =>
		split && run.sides.length === 1 ? { audience: run.sides[0], labels: t.audience } : null;
</script>

{#each runs as run (run.key)}
	{@const block = run.blocks[0]}
	{@const heading = run.first ? 'h1' : 'h2'}
	<!-- Tagged by type, so switching sides can land on the matching section,
	     and by side, so only the visitor's shows -->
	<div
		class="run"
		data-run={block.blockType}
		data-after-intro={run.afterIntro.join(' ') || undefined}
		{...blockAttrs(block)}
	>
		{#if block.blockType === 'highlight'}
			<section class="section">
				<div class="wrap highlights">
					{#each run.blocks as highlight, i (highlight.id ?? i)}
						<Highlight block={highlight} />
					{/each}
				</div>
			</section>
		{:else if block.blockType === 'intro'}
			<Intro {block} {heading} copyLabels={t.copyButton} switcher={switcherFor(run)} />
		{:else if block.blockType === 'hero'}
			<Hero {block} {heading} fallbackTitle={pageTitle} />
		{:else if block.blockType === 'screenshot'}
			<Screenshot {block} />
		{:else if block.blockType === 'showcase'}
			<Showcase {block} labels={t.screenshot} />
		{:else if block.blockType === 'steps'}
			<Steps {block} />
		{:else if block.blockType === 'features'}
			<Features {block} />
		{:else if block.blockType === 'commands'}
			<Commands {block} />
		{:else if block.blockType === 'latest_posts'}
			<LatestPosts {block} {posts} {locale} />
		{:else if block.blockType === 'call_to_action'}
			<CallToAction {block} />
		{:else if block.blockType === 'contact_form'}
			<ContactForm {block} labels={t.contactForm} />
		{:else if block.blockType === 'rich_text'}
			<RichText {block} />
		{:else if block.blockType === 'gallery'}
			<Gallery {block} emptyText={t.pages.emptyGallery} />
		{:else if block.blockType === 'media_text'}
			<MediaText {block} />
		{/if}
	</div>
{/each}

<style>
	.highlights {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 1.5rem;
	}

	@media (min-width: 56rem) {
		.highlights {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
