<script lang="ts">
	/**
	 * A request form, such as asking for a demo. What a visitor sends is filed
	 * under Submissions with the block's subject. The words around the form come
	 * from the block; the form's own labels from copy.ts.
	 */
	import { tick } from 'svelte';
	import { page } from '$app/state';
	import { edit } from 'sailorcms/utils/edit';
	import Turnstile from 'sailorcms/utils/turnstile/Turnstile.svelte';
	import type { Copy } from '../copy';
	import { requestDemo } from '../contact.remote';
	import type { Block } from './types';

	let { block, labels }: { block: Block; labels: Copy['contactForm'] } = $props();

	// Each point is a row, so it's edited on the page by itself
	const points = $derived(
		((block.points ?? []) as Array<{ text?: string | null }>).filter((point) => point.text)
	);

	// Set after an enhanced send; without JavaScript the page reloads with a result
	let sent = $state<boolean | null>(null);
	const done = $derived(sent ?? requestDemo.result?.ok === true);
	const sending = $derived(requestDemo.pending > 0);
	let thanks = $state<HTMLElement>();

	// Turnstile shows nothing unless PUBLIC_TURNSTILE_SITE_KEY is set
	let token = $state('');
	let resetTurnstile = $state(() => {});

	const fields = requestDemo.fields;
	type IssueCode = keyof Copy['contactForm']['issues'];
	const say = (code: string) => labels.issues[code as IssueCode] ?? code;
	// Issues about the whole form rather than one field
	const general = $derived(
		(fields.allIssues() ?? []).filter((issue) =>
			['robot', 'busy', 'failed'].includes(issue.message)
		)
	);

	const enhanced = requestDemo.enhance(async (form) => {
		try {
			if (await form.submit()) {
				form.element.reset();
				sent = true;
				await tick();
				thanks?.focus();
			}
		} catch (error) {
			console.error(error);
		}
		// A token is good for one check, sent or not
		resetTurnstile();
	});

	async function another() {
		sent = false;
		await tick();
		document.getElementById('demo-name')?.focus();
	}

	/** https://divint.no/ → divint.no, for the about line's link */
	const hostOf = (href: string) => {
		try {
			return new URL(href).host.replace(/^www\./, '');
		} catch {
			return href;
		}
	};
</script>

<section class="section contact-section" id="demo" {...edit(block)}>
	<div class="wrap">
		<div class="card contact">
			<div class="intro">
				{#if block.eyebrow}<p class="eyebrow" {...edit(block, 'eyebrow')}>{block.eyebrow}</p>{/if}
				<h2 class="section-title" {...edit(block, 'title')}>{block.title}</h2>
				{#if block.text}<p class="standfirst" {...edit(block, 'text')}>{block.text}</p>{/if}
				{#if points.length}
					<ul class="points">
						{#each points as point, i (i)}
							<li {...edit(point)}>
								<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
								<span {...edit(point, 'text')}>{point.text}</span>
							</li>
						{/each}
					</ul>
				{/if}
				{#if block.maker_text}
					<p class="maker" {...edit(block, 'maker_text')}>
						{block.maker_text}
						{#if block.maker_link}
							<a href={block.maker_link} rel="noopener">{hostOf(block.maker_link)}</a>
						{/if}
					</p>
				{/if}
			</div>

			{#if done}
				<div class="thanks" role="status">
					<span class="badge" aria-hidden="true">
						<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5" /></svg>
					</span>
					<h3 tabindex="-1" bind:this={thanks} {...edit(block, 'success_title')}>
						{block.success_title || labels.thanksTitle}
					</h3>
					<p {...edit(block, 'success_text')}>{block.success_text || labels.thanksText}</p>
					<button type="button" class="button quiet" onclick={another}>{labels.again}</button>
				</div>
			{/if}
			<!-- Hidden rather than removed while thanking, so a reset really clears it -->
			<div class="request" hidden={done}>
				<form {...enhanced} id="demo-form" class="form" novalidate>
					<input {...fields.subject.as('hidden', block.subject || '')} />
					<input {...fields.source.as('hidden', page.url.pathname)} />
					<input {...fields._turnstile.as('hidden', '')} value={token} />

					<label class="field">
						<span>{labels.name}</span>
						<input {...fields.name.as('text')} id="demo-name" autocomplete="name" required />
						{#each fields.name.issues() ?? [] as issue, i (i)}<small class="issue">
								{say(issue.message)}
							</small>{/each}
					</label>
					<label class="field">
						<span>{labels.company} <em>{labels.optional}</em></span>
						<input {...fields.company.as('text')} autocomplete="organization" />
						{#each fields.company.issues() ?? [] as issue, i (i)}<small class="issue">
								{say(issue.message)}
							</small>{/each}
					</label>
					<label class="field">
						<span>{labels.email}</span>
						<input {...fields.email.as('email')} autocomplete="email" required />
						{#each fields.email.issues() ?? [] as issue, i (i)}<small class="issue">
								{say(issue.message)}
							</small>{/each}
					</label>
					<label class="field">
						<span>{labels.phone} <em>{labels.optional}</em></span>
						<input {...fields.phone.as('tel')} autocomplete="tel" />
						{#each fields.phone.issues() ?? [] as issue, i (i)}<small class="issue">
								{say(issue.message)}
							</small>{/each}
					</label>
					<label class="field wide">
						<span>{labels.message} <em>{labels.optional}</em></span>
						<textarea {...fields.message.as('text')} rows="4"></textarea>
						{#each fields.message.issues() ?? [] as issue, i (i)}<small class="issue">
								{say(issue.message)}
							</small>{/each}
					</label>

					{#each general as issue, i (i)}
						<p class="issue wide" role="alert">{say(issue.message)}</p>
					{/each}
				</form>
				<!-- Outside the form: Turnstile adds an input of its own, which remote forms refuse -->
				<div class="submit">
					<Turnstile bind:token bind:reset={resetTurnstile} />
					<button
						form="demo-form"
						class="button primary"
						disabled={sending}
						{...edit(block, 'submit_label')}
					>
						{sending ? labels.sending : block.submit_label || labels.submit}
						{#if !sending}
							<svg viewBox="0 0 24 24" aria-hidden="true">
								<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
							</svg>
						{/if}
					</button>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	/* The page's last word: the footer's margin is enough below it */
	.contact-section {
		padding-bottom: 0;
		scroll-margin-top: 4rem;
	}

	.contact {
		position: relative;
		overflow: hidden;
		display: grid;
		gap: 2.5rem;
		padding: 2rem 1.25rem;
	}

	@media (min-width: 48rem) {
		.contact {
			padding: 3.5rem 3rem;
		}
	}

	@media (min-width: 60rem) {
		.contact {
			grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
			gap: 4rem;
			align-items: start;
		}
	}

	.contact::before {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(ellipse 60% 70% at 0% 120%, var(--subtle) 0%, transparent 70%);
		pointer-events: none;
	}

	.contact > * {
		position: relative;
	}

	.intro {
		display: flex;
		flex-direction: column;
		gap: 0.875rem;
	}

	.points {
		list-style: none;
		margin: 0.75rem 0 0;
		padding: 0;
		display: grid;
		gap: 0.625rem;
	}

	.points li {
		display: flex;
		gap: 0.625rem;
		align-items: flex-start;
		line-height: 1.5;
	}

	svg {
		width: 1rem;
		height: 1rem;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.points svg {
		margin-top: 0.2rem;
		color: var(--accent);
	}

	/* Who answers, set apart from the points by a hairline */
	.maker {
		margin: 0.75rem 0 0;
		padding-top: 1.125rem;
		border-top: 1px solid var(--line);
		font-size: var(--step--1);
		line-height: 1.6;
		color: var(--muted);
	}

	.maker a {
		color: var(--ink);
		font-weight: 500;
		white-space: nowrap;
	}

	.request:not([hidden]) {
		display: grid;
		gap: 1.25rem;
	}

	.form {
		display: grid;
		gap: 1rem;
	}

	@media (min-width: 36rem) {
		.form {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.wide {
			grid-column: 1 / -1;
		}
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
		font-size: 0.875rem;
		font-weight: 500;
	}

	.field em {
		font-style: normal;
		font-weight: 400;
		color: var(--muted);
	}

	.field input,
	.field textarea {
		font: inherit;
		font-size: 0.9375rem;
		font-weight: 400;
		color: var(--ink);
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: calc(var(--radius) - 2px);
		padding: 0.5rem 0.75rem;
		min-height: 2.5rem;
		box-shadow: 0 1px 2px rgb(0 0 0 / 0.04);
		transition:
			border-color 0.15s,
			box-shadow 0.15s;
	}

	.field textarea {
		resize: vertical;
		min-height: 6.5rem;
	}

	.field input:focus-visible,
	.field textarea:focus-visible {
		outline: none;
		border-color: var(--focus);
		box-shadow: 0 0 0 3px color-mix(in oklab, var(--focus) 25%, transparent);
	}

	.field [aria-invalid='true'] {
		border-color: #d9534f;
	}

	.issue {
		font-size: 0.8125rem;
		font-weight: 400;
		color: #d9534f;
		margin: 0;
	}

	@media (prefers-color-scheme: dark) {
		.field [aria-invalid='true'] {
			border-color: #f08a85;
		}

		.issue {
			color: #f08a85;
		}
	}

	.submit {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-top: 0.25rem;
	}

	/* With no widget, the button still sits on the right */
	.submit .button {
		margin-left: auto;
	}

	.submit .button[disabled] {
		opacity: 0.7;
		cursor: progress;
	}

	.thanks {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.75rem;
		padding: 2rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--surface);
	}

	.thanks h3 {
		font-size: var(--step-1, 1.25rem);
		letter-spacing: -0.02em;
		outline: none;
	}

	.thanks p {
		color: var(--muted);
		line-height: 1.6;
		margin: 0 0 0.5rem;
	}

	.badge {
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		border-radius: 999px;
		background: color-mix(in oklab, var(--accent) 15%, transparent);
		color: var(--accent);
	}
</style>
