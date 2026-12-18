import { getCollectionsFor, getHomeItemFor } from 'sailorcms/utils/data';
import { extractSEO, generateMetaTags } from 'sailorcms/utils/content/seo';
import { getSiteSettings } from 'sailorcms/utils/index';
import { highlightBlocks } from '../highlight.server';
import type { PageServerLoad } from './$types';

// The front page is the page set as home (content.home in templates/settings.ts,
// or the Home page switch in the admin), in the visitor's language
export const load: PageServerLoad = async (event) => {
	const home = await getHomeItemFor(event, {
		includeBlocks: true,
		includeTranslations: true, // for the language switcher and hreflang
		loadFullFileObjects: true // images as files, so they carry their alt text
	});

	if (!home) return { home: null, posts: [], metaTags: '' };

	// Code samples in colour, done here so the browser gets plain HTML
	await highlightBlocks(home.blocks);

	// Only fetched when the page has a Latest Posts block
	const wantsPosts = home.blocks?.some(
		(b: { blockType: string }) => b.blockType === 'latest_posts'
	);
	const posts = wantsPosts
		? (
				await getCollectionsFor(event, 'posts', {
					status: 'published',
					limit: 3,
					orderBy: 'created_at',
					order: 'desc',
					routePattern: '/blog'
				})
			).items
		: [];

	const site = await getSiteSettings();
	const seo = await extractSEO(home, {
		siteName: site.siteName || 'Sailor CMS',
		siteDescription: site.siteDescription,
		siteLang: event.locals.contentLocale ?? site.siteLang
	});

	return { home, posts, metaTags: generateMetaTags(seo) };
};
