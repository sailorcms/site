/**
 * The Developer / Business switch in the browser, and the toggle's place on
 * the page.
 *
 * Every side's blocks are in the page, and Sailor's `setAudience` shows one
 * side by marking <html>. This adds the site's touches around it: the browser
 * crossfades old into new with a view transition, and the visitor keeps their
 * place on each side.
 */
import { flushSync } from 'svelte';
import { audience, setAudience as showSide } from 'sailorcms/utils/audience';
import { isAudience, type Audience } from './audience';

export const audienceSwitch = $state({
	/** How many tracked toggles are on the page (one per side's intro) */
	present: 0,
	/** ...and the one showing has scrolled away under the header */
	offscreen: false
});

/** The side showing. The default until the page has hydrated. */
export const currentAudience = (): Audience => {
	const side = audience.current;
	return isAudience(side) ? side : 'business';
};

let switching = false;

/** Where the visitor was on each side, to come back to it. Cleared on navigation. */
const positions: Partial<Record<Audience, number>> = {};
export const forgetPositions = () => {
	delete positions.developers;
	delete positions.business;
};

/** The sticky header's height: the page's visible top starts under it. */
const headerHeight = () =>
	document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;

/** The sections showing: the other side's are hidden and take no room. */
const shownRuns = (type?: string) =>
	[...document.querySelectorAll<HTMLElement>(type ? `[data-run="${type}"]` : '[data-run]')].filter(
		(el) => el.getClientRects().length > 0
	);

/** The section at the top of the view: its type, which one of that type, and how far into it. */
function sectionAtTop() {
	const top = headerHeight();
	const runs = shownRuns();
	const run = runs.find((el) => el.getBoundingClientRect().bottom > top + 1);
	if (!run) return null;
	const type = run.dataset.run!;
	return {
		type,
		nth: runs.filter((el) => el.dataset.run === type).indexOf(run),
		into: top - run.getBoundingClientRect().top
	};
}

/** The same kind of section on the new side, at the same depth, if it has one. */
function scrollToMatch(anchor: NonNullable<ReturnType<typeof sectionAtTop>>) {
	const same = shownRuns(anchor.type);
	const run = same[Math.min(anchor.nth, same.length - 1)];
	if (!run) return false;
	const rect = run.getBoundingClientRect();
	const into = Math.min(Math.max(anchor.into, 0), Math.max(rect.height - 80, 0));
	window.scrollTo({ top: rect.top + window.scrollY - headerHeight() + into, behavior: 'instant' });
	return true;
}

/**
 * Switch sides, landing where the visitor was on the other side, else on the
 * matching section, else at the top. `toTop` always starts at the top (the
 * "For developers" buttons).
 */
export function setAudience(next: Audience, { toTop = false } = {}) {
	const from = currentAudience();
	if (switching || next === from) return;
	const atTop = window.scrollY < 4;
	const anchor = toTop || atTop ? null : sectionAtTop();
	positions[from] = window.scrollY;

	const apply = () => {
		// Show the new side (and let the toggles follow) before scrolling to it
		flushSync(() => showSide(next));
		const remembered = toTop ? undefined : positions[next];
		if (remembered !== undefined) {
			window.scrollTo({ top: remembered, behavior: 'instant' });
		} else if (!(anchor && scrollToMatch(anchor))) {
			window.scrollTo({ top: 0, behavior: 'instant' });
		}
	};

	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (!document.startViewTransition || reduced) {
		apply();
		return;
	}
	switching = true;
	// The browser snapshots the page, the side changes and scrolls in one go, then it crossfades
	const transition = document.startViewTransition(apply);
	transition.finished.finally(() => (switching = false));
}

/**
 * Links in the content to `?for=…` (the "For developers" buttons) switch the
 * with the same crossfade as the toggle, from the top of the other side.
 * Without this they'd still work, as a navigation that `watchAudience` picks
 * up, just without the crossfade. Listened to while capturing, so it runs
 * before SvelteKit's router takes the click.
 */
export function handleAudienceLinks(event: MouseEvent) {
	if (!audienceSwitch.present || event.defaultPrevented) return;
	if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
	const link = (event.target as Element | null)?.closest?.('a[href^="?"]');
	const value = link && new URLSearchParams(link.getAttribute('href') ?? '').get('for');
	if (!isAudience(value)) return;
	event.preventDefault();
	setAudience(value, { toTop: true });
}
