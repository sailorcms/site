
export const introBlock = {
	name: 'Intro',
	slug: 'intro',
	description: 'The top of a landing page: headline, two buttons and an install command',
	icon: 'Sailboat',
	category: 'Landing',
	options: {
		titleField: 'title'
	},
	fields: {
		eyebrow: { type: 'string', label: 'Eyebrow', description: 'A few words above the headline' },
		title: { type: 'string', required: true, label: 'Headline' },
		text: { type: 'text', label: 'Text' },
		primary_label: { type: 'string', label: 'Main button' },
		primary_link: { type: 'string', label: 'Main button link' },
		secondary_label: { type: 'string', label: 'Second button' },
		secondary_link: { type: 'string', label: 'Second button link' },
		commands: {
			type: 'textarea',
			label: 'Install commands',
			description: 'One shell command per line, shown with a copy button'
		},
		note: { type: 'string', label: 'Note', description: 'Small print under the commands' },
		sort: { hidden: true }
	}
};
