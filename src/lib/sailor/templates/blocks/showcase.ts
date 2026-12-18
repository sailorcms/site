
export const showcaseBlock = {
	name: 'Showcase',
	slug: 'showcase',
	description: 'A tour of the admin: tabs, each with a screenshot or code and a few words',
	icon: 'GalleryHorizontal',
	category: 'Landing',
	options: {
		titleField: 'title'
	},
	fields: {
		eyebrow: { type: 'string', label: 'Eyebrow' },
		title: { type: 'string', required: true, label: 'Title' },
		text: { type: 'text', label: 'Text' },
		stops: {
			type: 'array',
			label: 'Stops',
			items: {
				type: 'object',
				label: 'Stop',
				properties: {
					label: { type: 'string', required: true, label: 'Tab label' },
					// The values match stopIcons in src/routes/(site)/blocks/icons.ts
					icon: {
						type: 'select',
						label: 'Icon',
						description: 'Shown before the tab label',
						options: [
							{ label: 'Dashboard', value: 'dashboard' },
							{ label: 'Pages', value: 'pages' },
							{ label: 'Editing', value: 'edit' },
							{ label: 'Click to edit', value: 'click' },
							{ label: 'Images', value: 'images' },
							{ label: 'Crop', value: 'crop' },
							{ label: 'History', value: 'history' },
							{ label: 'Search', value: 'search' },
							{ label: 'Languages', value: 'languages' },
							{ label: 'Globe', value: 'globe' },
							{ label: 'Assistant', value: 'assistant' },
							{ label: 'Bot', value: 'bot' },
							{ label: 'Users', value: 'users' },
							{ label: 'Access', value: 'access' },
							{ label: 'Inbox', value: 'inbox' },
							{ label: 'Settings', value: 'settings' },
							{ label: 'Code', value: 'code' },
							{ label: 'Blocks', value: 'blocks' },
							{ label: 'Braces', value: 'braces' }
						]
					},
					title: { type: 'string', required: true, label: 'Title' },
					text: { type: 'text', label: 'Text' },
					image: {
						type: 'file',
						label: 'Screenshot',
						items: { fileType: 'image', accept: 'image/*' }
					},
					image_dark: {
						type: 'file',
						label: 'Screenshot in dark mode',
						description: 'Shown to visitors whose device is set to dark',
						items: { fileType: 'image', accept: 'image/*' }
					},
					alt: { type: 'string', label: 'Alt text' },
					code: {
						type: 'textarea',
						label: 'Code',
						description: 'The code behind the screen, shown on top of it; or on its own, without a screenshot'
					},
					caption: {
						type: 'string',
						label: 'File name',
						description: 'Over the code, like templates/blocks/hero.ts. It also sets the colours.'
					}
				}
			}
		},
		sort: { hidden: true }
	}
};
