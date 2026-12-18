import type { Handle } from '@sveltejs/kit/hooks';
import { handleSailorHooks } from 'sailorcms/core/hooks/sailor-hooks';
import { getContentSettings, urlToContentLocale } from 'sailorcms/utils/data';

export const handle: Handle = async ({ event, resolve }) => {
	return handleSailorHooks(event, resolve, {
		// The site's language comes from the first path segment: /no/… is
		// Norwegian, anything else is English. The admin picks its own.
		resolveContentLocale: (event) => {
			if (event.url.pathname.startsWith('/sailor')) return null;
			const segment = event.url.pathname.split('/')[1] ?? '';
			return urlToContentLocale(segment) ?? getContentSettings().defaultLocale ?? null;
		}
	});
};
