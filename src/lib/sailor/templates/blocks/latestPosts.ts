
export const latestPostsBlock = {
	name: 'Latest Posts',
	slug: 'latest-posts',
	description: 'The newest posts, pulled from the posts collection',
	icon: 'Newspaper',
	category: 'Content',
	options: {
		titleField: 'title'
	},
	fields: {
		// The posts come from the collection at render; these head the list
		eyebrow: { type: 'string', label: 'Eyebrow' },
		title: { type: 'string', label: 'Title' },
		sort: { hidden: true }
	}
};
