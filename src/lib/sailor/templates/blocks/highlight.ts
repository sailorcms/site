
export const highlightBlock = {
	name: 'Highlight',
	slug: 'highlight',
	description: 'One feature told in a panel, with a code snippet. Two in a row sit side by side.',
	icon: 'Sparkles',
	category: 'Landing',
	options: {
		titleField: 'title'
	},
	fields: {
		eyebrow: { type: 'string', label: 'Eyebrow' },
		title: { type: 'string', required: true, label: 'Title' },
		text: { type: 'wysiwyg', label: 'Text' },
		code: { type: 'textarea', label: 'Code snippet' },
		link_label: { type: 'string', label: 'Link text' },
		link: { type: 'string', label: 'Link' },
		sort: { hidden: true }
	}
};
