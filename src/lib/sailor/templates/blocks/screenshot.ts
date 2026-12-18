
export const screenshotBlock = {
	name: 'Screenshot',
	slug: 'screenshot',
	description: 'A wide screenshot with a caption',
	icon: 'Monitor',
	category: 'Landing',
	options: {
		titleField: 'caption'
	},
	fields: {
		// The block's own title isn't shown; the caption names it in the editor
		title: { hidden: true },
		image: {
			type: 'file',
			required: true,
			label: 'Image',
			items: { fileType: 'image', accept: 'image/*' }
		},
		image_dark: {
			type: 'file',
			label: 'Image in dark mode',
			description: 'Shown to visitors whose device is set to dark',
			items: { fileType: 'image', accept: 'image/*' }
		},
		alt: {
			type: 'string',
			label: 'Alt text',
			description: "What the screenshot shows, in this page's language"
		},
		caption: { type: 'string', label: 'Caption' },
		sort: { hidden: true }
	}
};
