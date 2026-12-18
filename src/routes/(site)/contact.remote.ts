import * as v from 'valibot';
import { invalid } from '@sveltejs/kit';
import { form, getRequestEvent } from '$app/server';
import * as env from '$app/env/private';
import { createGlobalItem } from 'sailorcms/utils/data';
import { sendMail } from 'sailorcms/utils/mail/server';
import { verifyTurnstileToken } from 'sailorcms/utils/turnstile/server';

/*
 * Requests from the site's contact form land in the Submissions global,
 * where editors follow them up. Set CONTACT_EMAIL to also get each one
 * by email.
 *
 * Spam is kept out by Sailor's Turnstile check (when its keys are set) and
 * a per-visitor limit.
 *
 * Issue messages are codes ('name', 'email', 'tooLong', 'robot', 'busy',
 * 'failed');
 * the form turns them into words in the visitor's language.
 */

const text = (max: number) =>
	v.pipe(v.optional(v.string(), ''), v.trim(), v.maxLength(max, 'tooLong'));

const schema = v.object({
	name: v.pipe(
		v.optional(v.string(), ''),
		v.trim(),
		v.nonEmpty('name'),
		v.maxLength(200, 'tooLong')
	),
	company: text(200),
	email: v.pipe(v.optional(v.string(), ''), v.trim(), v.email('email'), v.maxLength(320, 'email')),
	phone: text(50),
	message: text(5000),
	subject: text(120),
	source: text(300),
	// Turnstile's token; the underscore keeps it from being sent back
	_turnstile: v.optional(v.string(), '')
});

// A few requests per visitor per window is plenty for a demo form
const windowMs = 10 * 60 * 1000;
const perWindow = 5;
const recent = new Map<string, number[]>();

function tooMany(key: string) {
	const now = Date.now();
	const times = (recent.get(key) ?? []).filter((t) => now - t < windowMs);
	if (times.length >= perWindow) return true;
	times.push(now);
	recent.set(key, times);
	if (recent.size > 5000) {
		for (const [k, list] of recent) if (list.every((t) => now - t >= windowMs)) recent.delete(k);
	}
	return false;
}

export const requestDemo = form(schema, async (data) => {
	const event = getRequestEvent();
	let address = 'unknown';
	try {
		address = event.getClientAddress();
	} catch {
		// Some adapters can't tell; everyone then shares one allowance
	}
	// Lets everything through when TURNSTILE_SECRET_KEY isn't set, as in dev
	const human = await verifyTurnstileToken(
		data._turnstile,
		address === 'unknown' ? undefined : address
	);
	if (!human.success) invalid('robot');
	if (tooMany(address)) invalid('busy');

	const subject = data.subject || 'Demo request';
	try {
		await createGlobalItem({
			slug: 'submissions',
			data: {
				subject,
				name: data.name,
				email: data.email,
				phone: data.phone,
				company: data.company,
				message: data.message || '—',
				source: data.source,
				inquiry_status: 'new'
			}
		});
	} catch (error) {
		console.error('Contact form: could not save the request', error);
		invalid('failed');
	}

	if (env.CONTACT_EMAIL) {
		const details = [
			['Name', data.name],
			['Company', data.company],
			['Email', data.email],
			['Phone', data.phone],
			['Page', data.source]
		]
			.filter(([, value]) => value)
			.map(([label, value]) => `${label}: ${value}`);
		const lines = [...details, '', data.message || '(no message)'];
		// The request is saved either way, so a mail hiccup isn't the visitor's problem
		sendMail({
			to: env.CONTACT_EMAIL,
			subject: `${subject}: ${data.company || data.name}`,
			text: lines.join('\n'),
			replyTo: data.email
		})
			.then((result) => {
				if (!result.ok) console.error('Contact form: mail failed', result.error);
			})
			.catch((error) => console.error('Contact form: mail failed', error));
	}

	return { ok: true as const };
});
