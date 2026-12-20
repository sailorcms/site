/**
 * The labels the site's code writes itself, in each content locale: menus,
 * buttons, empty states, errors. Everything editors write, the front page
 * included, lives in the CMS and is translated in the admin.
 * Keys match across languages, so a missing string is a type error.
 */

export type Locale = 'en' | 'nb-NO';

const en = {
	layout: {
		navLabel: 'Main',
		languageLabel: 'Language',
		// Before Divint's logo at the foot of the page
		madeBy: 'Made by'
	},

	copyButton: {
		idle: 'Copy',
		done: 'Copied',
		label: 'Terminal',
		aria: 'Copy the install commands'
	},

	audience: {
		toggle: 'For developers'
	},

	screenshot: {
		expand: 'Show the screenshot larger',
		collapse: 'Show the screenshot smaller'
	},

	contactForm: {
		name: 'Name',
		company: 'Company',
		email: 'Email',
		phone: 'Phone',
		message: 'What would you like to see?',
		optional: 'optional',
		submit: 'Request a demo',
		sending: 'Sending…',
		thanksTitle: 'Thanks, we got it.',
		thanksText: "We'll get back to you within a working day to find a time.",
		again: 'Send another',
		issues: {
			name: 'Tell us your name.',
			email: "That email address doesn't look right.",
			tooLong: 'That is a bit long. Please shorten it.',
			robot: "We couldn't confirm you're not a robot. Please try again.",
			busy: 'Too many requests in a short time. Try again in a few minutes.',
			failed: "Something went wrong and the request wasn't sent. Please try again."
		}
	},

	docs: {
		title: 'Docs',
		menu: 'Docs',
		openMenu: 'Menu',
		onThisPage: 'On this page',
		previous: 'Previous',
		next: 'Next',
		edit: 'Edit this page on GitHub',
		englishOnly: '',
		searchLabel: 'Search the docs',
		searchPlaceholder: 'Search the docs…',
		searchButton: 'Search',
		searchTitle: 'Search the docs',
		searchNone: (q: string) => `Nothing in the docs matches “${q}”. Try fewer or different words.`,
		searchCount: (n: number, q: string) => `${n} ${n === 1 ? 'section' : 'sections'} match “${q}”`
	},

	blog: {
		title: 'Blog',
		empty: "No posts yet. Publish one in the admin's Posts collection and it appears here.",
		pagerLabel: 'More posts',
		newer: 'Newer posts',
		older: 'Older posts',
		updated: 'updated',
		related: 'More from the blog',
		untranslated: "This post isn't in English yet, so you're reading the original."
	},

	pages: {
		title: 'Pages',
		empty: "No pages yet. Publish one in the admin's Pages collection and it appears here.",
		emptyPage: 'This page has no content yet. Add blocks to it in the admin.',
		emptyGallery: 'This gallery has no images yet.',
		untranslated: "This page isn't in English yet, so you're reading the original."
	},

	search: {
		title: 'Search',
		titleFor: (q: string) => `Search: ${q}`,
		label: 'Search the site',
		placeholder: 'Posts, pages, questions…',
		button: 'Search',
		intro: 'Search every post, page and FAQ on the site.',
		none: (q: string) => `Nothing matches “${q}”. Try fewer or different words.`,
		count: (n: number, q: string) => `${n} ${n === 1 ? 'result' : 'results'} for “${q}”`,
		pagerLabel: 'More results',
		previous: 'Previous results',
		more: 'More results',
		untitled: 'Untitled'
	},

	error: {
		label: (status: number) => `Error ${status}`,
		missingTitle: 'Not found',
		brokenTitle: 'Something went wrong',
		missingHeading: 'This page isn’t here',
		brokenHeading: 'This page couldn’t load',
		missingText: 'The address may be mistyped, or the page was moved or unpublished.',
		brokenText: 'The server ran into a problem. Try again in a moment.',
		home: 'Go to the front page'
	},

	noHome: {
		title: 'No front page yet',
		text: 'Create a page with the slug “home” in the admin, or switch on Home page in a page’s sidebar.',
		admin: 'Open the admin'
	},

	pageOf: (page: number, total: number) => `Page ${page} of ${total}`
};

export type Copy = typeof en;

const nb: Copy = {
	layout: {
		navLabel: 'Hovedmeny',
		languageLabel: 'Språk',
		madeBy: 'Laget av'
	},

	copyButton: {
		idle: 'Kopier',
		done: 'Kopiert',
		label: 'Terminal',
		aria: 'Kopier installasjonskommandoene'
	},

	audience: {
		toggle: 'For utviklere'
	},

	screenshot: {
		expand: 'Vis skjermbildet større',
		collapse: 'Vis skjermbildet mindre'
	},

	contactForm: {
		name: 'Navn',
		company: 'Bedrift',
		email: 'E-post',
		phone: 'Telefon',
		message: 'Hva vil du gjerne se?',
		optional: 'valgfritt',
		submit: 'Be om en demo',
		sending: 'Sender…',
		thanksTitle: 'Takk, vi har fått den.',
		thanksText: 'Vi tar kontakt innen en arbeidsdag for å finne et tidspunkt.',
		again: 'Send en til',
		issues: {
			name: 'Skriv inn navnet ditt.',
			email: 'E-postadressen ser ikke riktig ut.',
			tooLong: 'Det ble litt langt. Kort det gjerne ned.',
			robot: 'Vi fikk ikke bekreftet at du ikke er en robot. Prøv igjen.',
			busy: 'For mange forespørsler på kort tid. Prøv igjen om noen minutter.',
			failed: 'Noe gikk galt, og forespørselen ble ikke sendt. Prøv igjen.'
		}
	},

	docs: {
		title: 'Dokumentasjon',
		menu: 'Dokumentasjon',
		openMenu: 'Meny',
		onThisPage: 'På denne siden',
		previous: 'Forrige',
		next: 'Neste',
		edit: 'Rediger denne siden på GitHub',
		englishOnly: 'Dokumentasjonen er på engelsk.',
		searchLabel: 'Søk i dokumentasjonen',
		searchPlaceholder: 'Søk i dokumentasjonen…',
		searchButton: 'Søk',
		searchTitle: 'Søk i dokumentasjonen',
		searchNone: (q: string) =>
			`Ingenting i dokumentasjonen passer med «${q}». Prøv færre eller andre ord.`,
		searchCount: (n: number, q: string) => `${n} avsnitt passer med «${q}»`
	},

	blog: {
		title: 'Blogg',
		empty:
			'Ingen innlegg ennå. Publiser et i samlingen Innlegg i adminpanelet, så dukker det opp her.',
		pagerLabel: 'Flere innlegg',
		newer: 'Nyere innlegg',
		older: 'Eldre innlegg',
		updated: 'oppdatert',
		related: 'Mer fra bloggen',
		untranslated: 'Dette innlegget finnes ikke på norsk ennå, så du leser originalen.'
	},

	pages: {
		title: 'Sider',
		empty: 'Ingen sider ennå. Publiser en i samlingen Sider i adminpanelet, så dukker den opp her.',
		emptyPage: 'Denne siden har ikke noe innhold ennå. Legg til blokker i adminpanelet.',
		emptyGallery: 'Dette galleriet har ingen bilder ennå.',
		untranslated: 'Denne siden finnes ikke på norsk ennå, så du leser originalen.'
	},

	search: {
		title: 'Søk',
		titleFor: (q) => `Søk: ${q}`,
		label: 'Søk på nettstedet',
		placeholder: 'Innlegg, sider, spørsmål …',
		button: 'Søk',
		intro: 'Søk i alle innlegg, sider og spørsmål på nettstedet.',
		none: (q) => `Ingen treff for «${q}». Prøv færre eller andre ord.`,
		count: (n, q) => `${n} treff for «${q}»`,
		pagerLabel: 'Flere treff',
		previous: 'Forrige side',
		more: 'Flere treff',
		untitled: 'Uten tittel'
	},

	error: {
		label: (status) => `Feil ${status}`,
		missingTitle: 'Fant ikke siden',
		brokenTitle: 'Noe gikk galt',
		missingHeading: 'Denne siden finnes ikke',
		brokenHeading: 'Denne siden kunne ikke lastes',
		missingText: 'Adressen kan være feilskrevet, eller siden er flyttet eller avpublisert.',
		brokenText: 'Serveren fikk et problem. Prøv igjen om litt.',
		home: 'Gå til forsiden'
	},

	noHome: {
		title: 'Ingen forside ennå',
		text: 'Lag en side med slugen «home» i adminpanelet, eller slå på Forside i sidepanelet til en side.',
		admin: 'Åpne adminpanelet'
	},

	pageOf: (page, total) => `Side ${page} av ${total}`
};

const copy: Record<Locale, Copy> = { en, 'nb-NO': nb };

/** The site's words for a content locale; English when it isn't one we write. */
export function copyFor(locale: string | null | undefined): Copy {
	return copy[locale as Locale] ?? en;
}
