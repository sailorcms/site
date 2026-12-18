
export const contactFormBlock = {
	name: 'Contact form',
	slug: 'contact_form',
	description: 'A form that files requests under Submissions, such as asking for a demo',
	icon: 'MailPlus',
	category: 'Landing',
	options: {
		titleField: 'title'
	},
	fields: {
		eyebrow: { type: 'string', label: 'Eyebrow' },
		title: { type: 'string', required: true, label: 'Title' },
		text: { type: 'text', label: 'Text' },
		points: {
			type: 'array',
			label: 'Points',
			description: 'A short list next to the form',
			items: {
				type: 'object',
				label: 'Point',
				properties: {
					text: { type: 'string', required: true, label: 'Point' }
				}
			}
		},
		subject: {
			type: 'string',
			label: 'Filed as',
			description: 'The subject requests get under Submissions, such as "Demo request"'
		},
		submit_label: { type: 'string', label: 'Button' },
		success_title: { type: 'string', label: 'Thank-you heading' },
		success_text: { type: 'text', label: 'Thank-you text' },
		sort: { hidden: true }
	}
};
