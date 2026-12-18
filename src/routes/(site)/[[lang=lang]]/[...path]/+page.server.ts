import { getSiteSettings } from 'sailorcms/utils/index';
import { getCollectionsFor } from 'sailorcms/utils/data';
import { extractSEO, generateMetaTags, generateJsonLd } from 'sailorcms/utils/content/seo';
import { error, redirect } from '@sveltejs/kit';
import { highlightBlocks } from '../../highlight.server';
import type { PageServerLoad } from './$types';

// Pages live at the site's root: /<slug>, and a child page under its parent's
// path. Routes of their own (blog, search) win over this one.
export const load: PageServerLoad = async (event) => {
	const { params } = event;
	const slug = params.path.split('/').pop();
	if (!slug) error(404, 'Page not found');

	// In the visitor's language, from the URL's /no prefix
	const page = await getCollectionsFor(event, 'pages', {
		itemSlug: slug,
		includeTranslations: true, // for the language switcher
		status: 'published',
		includeBlocks: true, // Include blocks for page content
		loadFullFileObjects: true // Images as files, so they carry their alt text
	});

	if (!page) error(404, 'Page not found');
	// A page reached by its slug under the wrong parent goes to where it lives.
	// An untranslated page shown in its original language keeps its address.
	if (!page.isFallback && page.url !== event.url.pathname) redirect(308, page.url);

	// Get site configuration for proper site name
	const siteConfig = await getSiteSettings();

	const seoData = await extractSEO(page, {
		siteName: siteConfig.siteName || 'Sailor CMS',
		siteDescription: siteConfig.siteDescription,
		siteLang: event.locals.contentLocale ?? siteConfig.siteLang
		// ogType defaults to 'website' — pages aren't articles
	});

	// Generate HTML meta tags for the head
	const metaTags = generateMetaTags(seoData);

	// JSON-LD: BreadcrumbList only (no Article block for plain pages)
	const jsonLd = await generateJsonLd(page, {
		siteName: siteConfig.siteName,
		siteUrl: siteConfig.siteUrl
	});

	return {
		page, // Automatically includes .url and .breadcrumbs properties
		blocks: await highlightBlocks(page.blocks || []), // with their code samples in colour
		seoData,
		metaTags,
		jsonLd
	};
};
