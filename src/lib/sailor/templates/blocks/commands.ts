
export const commandsBlock = {
	name: 'Command list',
	slug: 'commands',
	description: 'Text beside a list of commands and what each one does',
	icon: 'SquareTerminal',
	category: 'Landing',
	options: {
		titleField: 'title'
	},
	fields: {
		eyebrow: { type: 'string', label: 'Eyebrow' },
		title: { type: 'string', required: true, label: 'Title' },
		text: { type: 'wysiwyg', label: 'Text' },
		commands: {
			type: 'array',
			label: 'Commands',
			items: {
				type: 'object',
				label: 'Command',
				properties: {
					command: { type: 'string', required: true, label: 'Command' },
					description: { type: 'string', label: 'What it does' }
				}
			}
		},
		footnote: { type: 'wysiwyg', label: 'Footnote', description: 'Small text under the text' },
		sort: { hidden: true }
	}
};
