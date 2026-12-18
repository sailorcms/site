import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { buildLocalePath } from 'sailorcms/utils/i18n';
import { getDefaultLocale } from 'sailorcms/utils/data';
import { getDoc, readingOrder } from '../../../docs.server';

export const load: PageServerLoad = async (event) => {
	const slug = event.params.slug.replace(/\/$/, '');
	const found = getDoc(slug);
	if (!found) error(404, 'Not found');
	const doc = await found;

	const locale = event.locals.contentLocale ?? getDefaultLocale() ?? 'en';
	const here = (href: string) => buildLocalePath(href, locale);
	// Links between docs pages follow the visitor's language too
	const html = doc.html.replace(/href="\/docs(?=[/"#])/g, `href="${here('/docs')}`);

	const at = readingOrder.findIndex((page) => page.slug === slug);
	const near = (i: number) =>
		readingOrder[i] ? { title: readingOrder[i].title, href: here(readingOrder[i].href) } : null;

	return {
		doc: { ...doc, html },
		previous: near(at - 1),
		next: near(at + 1)
	};
};
