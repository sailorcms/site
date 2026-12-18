import { defineEnvVars } from '@sveltejs/kit/env';
import { sailorEnvVars } from 'sailorcms/utils/env';

export const variables = defineEnvVars({
	...sailorEnvVars,
	CONTACT_EMAIL: {
		schema: (value: string | undefined) => value,
		description:
			'Where demo requests from the contact form are emailed. Leave unset to only file them under Submissions.'
	}
});
