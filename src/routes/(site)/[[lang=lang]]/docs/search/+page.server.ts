import type { PageServerLoad } from './$types';
import { buildLocalePath } from 'sailorcms/utils/i18n';
import { getDefaultLocale } from 'sailorcms/utils/data';
import { searchDocs } from '../../../docs.server';

export const load: PageServerLoad = async (event) => {
	const q = (event.url.searchParams.get('q') ?? '').trim().slice(0, 200);
	const locale = event.locals.contentLocale ?? getDefaultLocale() ?? 'en';
	const hits = searchDocs(q).map((hit) => ({ ...hit, href: buildLocalePath(hit.href, locale) }));
	return { q, hits };
};
