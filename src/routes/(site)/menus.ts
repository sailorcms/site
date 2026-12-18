/**
 * The site's menus and social links come from the CMS: Menus (header, footer)
 * and Site Details' social links, all under Globals in the admin.
 */

type MenuItem = { label?: string | null; url?: string | null; target?: string | null };
type Menu = { items?: MenuItem[] | null } | null | undefined;

export type MenuLink = { href: string; label: string; external: boolean; newTab: boolean };

/**
 * A menu's links. A site path (`/blog`, `/#features`) follows the visitor's
 * language; a full URL is left as it is.
 */
export function menuLinks(menu: Menu, here: (path: string) => string): MenuLink[] {
	return (menu?.items ?? [])
		.filter((item) => item.label && item.url)
		.map((item) => {
			const url = String(item.url);
			const local = url.startsWith('/');
			let href = url;
			if (local) {
				const [path, hash] = url.split('#');
				href = here(path || '/') + (hash ? `#${hash}` : '');
			}
			return {
				href,
				label: String(item.label),
				external: /^https?:\/\//.test(url),
				newTab: item.target === '_blank'
			};
		});
}

// Marks for the services the header can show as an icon
const marks: { match: RegExp; icon: string }[] = [
	{
		match: /(^|\.)github\.com$/,
		icon: 'M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z'
	},
	{
		match: /(^|\.)(discord\.gg|discord\.com)$/,
		icon: 'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z'
	}
];

type SocialLink = { title?: string | null; url?: string | null };

/** Social links with a known mark, for the header's icons. Others show in the footer only. */
export function socialMarks(links: SocialLink[] | null | undefined) {
	return (links ?? []).flatMap((link) => {
		if (!link.url) return [];
		let host = '';
		try {
			host = new URL(link.url).hostname;
		} catch {
			return [];
		}
		const mark = marks.find((m) => m.match.test(host));
		return mark ? [{ href: link.url, label: link.title || host, icon: mark.icon }] : [];
	});
}
