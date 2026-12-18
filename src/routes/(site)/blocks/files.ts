/** A block's file field as file objects, whether it came as ids or objects. */
export type SiteFile = { id: string; alt?: string | null; title?: string | null };

export function files(value: unknown): SiteFile[] {
	const list = Array.isArray(value) ? value : value ? [value] : [];
	return list
		.filter(Boolean)
		.map((file: string | SiteFile) => (typeof file === 'string' ? { id: file } : file));
}

/** A multi-line text field as its non-empty lines. */
export function lines(value: unknown): string[] {
	return typeof value === 'string'
		? value
				.split('\n')
				.map((line) => line.trim())
				.filter(Boolean)
		: [];
}
