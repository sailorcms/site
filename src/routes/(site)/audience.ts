/**
 * Who the front page is talking to: developers or business, the sides set
 * under `content.audiences` in settings.ts. Each block is for everyone or for
 * one side (its "Shown to" setting). Every side's blocks are in the page;
 * Sailor marks <html> with the side showing and its CSS hides the rest.
 * Business is the default; `?for=developers` picks a side in a link, and a
 * cookie remembers the choice.
 */
import { audiencesOf } from 'sailorcms/utils/blocks';

export const audiences = ['developers', 'business'] as const;
export type Audience = (typeof audiences)[number];

export const isAudience = (value: unknown): value is Audience =>
	audiences.includes(value as Audience);

/** The sides a block is shown to; all of them when it's for everyone. */
export function sidesOf(block: { audiences?: unknown }): Audience[] {
	const list = audiencesOf(block.audiences).filter(isAudience);
	return list.length ? list : [...audiences];
}
