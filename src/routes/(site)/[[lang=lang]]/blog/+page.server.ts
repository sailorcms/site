import { getCollectionsFor } from 'sailorcms/utils/data';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	const { url } = event;
	// Example: Blog listing with pagination using new clean API
	const page = parseInt(url.searchParams.get('page') || '1');
	const limit = 10;
	const offset = (page - 1) * limit;

	// Get published posts with pagination using the new utility API
	// In the visitor's language; pager links keep the /no prefix
	const result = await getCollectionsFor(event, 'posts', {
		status: 'published',
		includeBlocks: false, // Better performance for listing page
		limit,
		offset,
		orderBy: 'created_at',
		order: 'desc',
		routePattern: '/blog',
		currentPage: page
	});

	return {
		posts: result.items, // Items automatically include .url property
		hasMore: result.hasMore,
		total: result.total,
		pagination: result.pagination
	};
};
