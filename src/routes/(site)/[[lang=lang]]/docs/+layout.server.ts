import type { LayoutServerLoad } from './$types';
import { buildLocalePath } from 'sailorcms/utils/i18n';
import { getDefaultLocale } from 'sailorcms/utils/data';
import { nav } from '../../docs.server';

// The docs' menu, with links in the visitor's language (the pages are in English)
export const load: LayoutServerLoad = async (event) => {
	const locale = event.locals.contentLocale ?? getDefaultLocale() ?? 'en';
	const here = (href: string) => buildLocalePath(href, locale);
	return {
		docsNav: nav.map((section) => ({
			...section,
			href: here(section.href),
			children: section.children.map((child) => ({ ...child, href: here(child.href) }))
		})),
		docsSearch: here('/docs/search')
	};
};
