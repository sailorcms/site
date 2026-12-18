/**
 * Admin screenshots that open up to the page's full width. One at a time:
 * opening one closes any other. The change runs in a view transition, so the
 * screenshot grows into place and the words around it move along.
 */
import { flushSync } from 'svelte';

export const expanded = $state({ id: null as string | null });

/** Open `id`, or close it when it's already open (`null` closes whichever is). */
export function toggleExpanded(id: string | null, after?: () => void) {
	const next = id === expanded.id ? null : id;
	if (next === expanded.id) return; // closing when nothing is open
	const apply = () => {
		flushSync(() => (expanded.id = next));
		after?.();
	};
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (!document.startViewTransition || reduced) apply();
	// A transition cut short by the next one is fine: the change still happens
	else document.startViewTransition(apply).ready.catch(() => {});
}

/** Whether the window is wide enough for `query`, kept up to date. */
export function matches(query: string) {
	const state = $state({ value: false });
	$effect(() => {
		const list = window.matchMedia(query);
		state.value = list.matches;
		const onChange = () => (state.value = list.matches);
		list.addEventListener('change', onChange);
		return () => list.removeEventListener('change', onChange);
	});
	return state;
}
