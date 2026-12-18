import type { GlobalDefinition } from 'sailorcms/core/types';

export const menusGlobal: GlobalDefinition = {
	name: {
		singular: 'Menu',
		plural: 'Menus'
	},
	slug: 'menus',
	description: 'Navigation menus for the site',
	icon: 'Menu',
	dataType: 'relational',
	// Each language has its own labels; a translation keeps the menu's slug
	localized: true,
	options: {
		sortable: true,
		nestable: true
	},
	fields: {
		// Core fields auto-added by generator:
		// - title: string (required, used in CMS overviews)
		// - slug: string (required, unique, for URLs)
		// - status: enum (required, 'draft' | 'published' | 'archived')
		title: {
			label: 'Name',
			position: 'sidebar'
		},
		status: {
			type: 'select',
			label: 'Status',
			position: 'sidebar',
			options: [
				{ label: 'Draft', value: 'draft' },
				{ label: 'Published', value: 'published' }
			],
			default: 'published'
		},
		text: {
			type: 'text',
			label: 'Text',
			position: 'main',
			description: 'Words shown with the menu, such as a tagline in the footer'
		},
		small_print: {
			type: 'string',
			label: 'Small print',
			position: 'main',
			description: 'A short line after the copyright, such as "This site runs on Sailor."'
		},
		items: {
			type: 'array',
			label: 'Menu Items',
			nestable: true,
			position: 'main',
			width: 'full',
			expandable: true,
			collapsible: true,
			items: {
				type: 'object',
				label: 'Menu Item',
				properties: {
					label: {
						type: 'string',
						label: 'Title',
						required: true
					},
					url: {
						type: 'string',
						label: 'URL',
						required: true
					},
					target: {
						type: 'select',
						label: 'Target',
						options: [
							{ label: 'Same Window', value: '_self' },
							{ label: 'New Window', value: '_blank' }
						]
					}
				}
			}
		}
	}
};
