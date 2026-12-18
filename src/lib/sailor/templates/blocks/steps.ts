
export const stepsBlock = {
	name: 'Steps',
	slug: 'steps',
	description: 'Numbered steps, with code samples under them',
	icon: 'ListOrdered',
	category: 'Landing',
	options: {
		titleField: 'title'
	},
	fields: {
		eyebrow: { type: 'string', label: 'Eyebrow' },
		title: { type: 'string', required: true, label: 'Title' },
		steps: {
			type: 'array',
			label: 'Steps',
			items: {
				type: 'object',
				label: 'Step',
				properties: {
					title: { type: 'string', required: true, label: 'Title' },
					text: { type: 'text', label: 'Text' }
				}
			}
		},
		samples: {
			type: 'array',
			label: 'Code samples',
			items: {
				type: 'object',
				label: 'Code sample',
				properties: {
					caption: { type: 'string', label: 'Caption', description: 'A file name, or a few words' },
					code: { type: 'textarea', required: true, label: 'Code' }
				}
			}
		},
		sort: { hidden: true }
	}
};
