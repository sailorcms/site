import { defineEnvVars } from '@sveltejs/kit/env';
import { sailorEnvVars } from 'sailorcms/utils/env';

export const variables = defineEnvVars({
	...sailorEnvVars,
	CONTACT_EMAIL: {
		schema: (value: string | undefined) => value,
		description:
			'Where demo requests from the contact form are emailed. Leave unset to only file them under Submissions.'
	},
	// Umami (cookieless analytics). The script only loads when both are set.
	PUBLIC_UMAMI_SRC: {
		public: true,
		schema: (value: string | undefined) => value,
		description: 'URL of the Umami tracker script, e.g. https://umami.example.no/script.js.'
	},
	PUBLIC_UMAMI_WEBSITE_ID: {
		public: true,
		schema: (value: string | undefined) => value,
		description: 'The website ID from Umami (Settings → Websites).'
	},
	PUBLIC_UMAMI_DOMAINS: {
		public: true,
		schema: (value: string | undefined) => value,
		description:
			'Only count visits on these hostnames (comma-separated), e.g. sailorcms.io. Empty counts everywhere.'
	}
});
