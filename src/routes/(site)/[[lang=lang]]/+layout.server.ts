import type { LayoutServerLoad } from './$types';
import { getGlobals, getSiteSettings } from 'sailorcms/utils/index';
import { dependsOnContentLocale, getDefaultLocale, getGlobalsFor } from 'sailorcms/utils/data';

// Sailor's hook drops the trailing slash itself, so an old URL ending in one
// reaches its redirect in one hop.
export const trailingSlash = 'ignore';

export const load: LayoutServerLoad = async (event) => {
	// Re-run when the visitor switches language, so the layout's words follow
	dependsOnContentLocale(event);

	// The site's name and language from settings; contact and social links from
	// Site Details; the header and footer menus (and the footer's words) from
	// Menus, in the visitor's language. All edited under Globals in the admin.
	const [siteSettings, details, headerMenu, footerMenu] = await Promise.all([
		getSiteSettings(),
		getGlobals('details').catch(() => null),
		getGlobalsFor(event, 'menus', { itemSlug: 'header' }).catch(() => null),
		getGlobalsFor(event, 'menus', { itemSlug: 'footer' }).catch(() => null)
	]);

	return {
		user: event.locals.user,
		// Set by the hook in hooks.server.ts from the URL's /no prefix
		locale: event.locals.contentLocale ?? getDefaultLocale() ?? 'en',
		siteSettings,
		details,
		menus: { header: headerMenu, footer: footerMenu }
	};
};
