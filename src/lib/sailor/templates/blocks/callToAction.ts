
export const callToActionBlock = {
	name: 'Call to action',
	slug: 'call_to_action',
	description: 'A dark panel with a closing line and two buttons',
	icon: 'Megaphone',
	category: 'Landing',
	options: {
		titleField: 'title'
	},
	fields: {
		title: { type: 'string', required: true, label: 'Title' },
		text: { type: 'text', label: 'Text' },
		primary_label: { type: 'string', label: 'Main button' },
		primary_link: { type: 'string', label: 'Main button link' },
		secondary_label: { type: 'string', label: 'Second button' },
		secondary_link: { type: 'string', label: 'Second button link' },
		sort: { hidden: true }
	}
};
