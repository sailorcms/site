/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * A block as the site loaders give it: its type, its fields by name, and the
 * reference `edit()` reads in edit mode. Field shapes come from the block's
 * template in src/lib/sailor/templates/blocks.
 */
export type Block = {
	id?: string;
	blockType: string;
	/** The sides it's shown to, separated by spaces; empty for everyone */
	audiences?: string | null;
} & Record<string, any>;
