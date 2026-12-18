import { getCollectionsFor } from 'sailorcms/utils/data';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	// Get all published pages using the utility function
	const result = await getCollectionsFor(event, 'pages', {
		includeBlocks: false, // Skip relations for performance
		status: 'published',
		orderBy: 'created_at',
		order: 'desc'
	});

	return {
		pages: result.items // Each page automatically includes .url property
	};
};
