<script lang="ts">
	import '../../../app.css';
	import AuthWidget from 'sailorcms/components/sailor/AuthWidget.svelte';
	import DivintLogo from '../DivintLogo.svelte';
	import Analytics from '../Analytics.svelte';
	import { socialIcon } from '../social-icons';
	import SailLogo from 'sailorcms/components/sailor/harbour/SailLogo.svelte';
	import LanguageSwitcher, {
		type LanguageSwitcherTranslation
	} from 'sailorcms/components/sailor/site/LanguageSwitcher.svelte';
	import { page } from '$app/state';
	import { edit } from 'sailorcms/utils/edit';
	import {
		buildLocaleHref,
		buildLocalePath,
		getContentLocales,
		getContentSettings,
		getCurrentTranslations,
		getDefaultLocale,
		urlToContentLocale,
		watchContentLocale
	} from 'sailorcms/utils/i18n';
	import { menuLinks, socialMarks } from '../menus';
	import { copyFor } from '../copy';
	import AudienceSwitch from '../blocks/AudienceSwitch.svelte';
	import { afterNavigate } from '$app/navigation';
	import { watchAudience } from 'sailorcms/utils/audience';
	import {
		audienceSwitch,
		currentAudience,
		forgetPositions,
		handleAudienceLinks
	} from '../switch-state.svelte';

	let { children, data } = $props();

	const locales = getContentLocales();
	const defaultLocale = getDefaultLocale();
	const { urlAliases, urlStrategy } = getContentSettings();

	// <html lang> is set by Sailor's hook on a full load; this keeps it, and the
	// content loaders, in step on client-side navigation
	watchContentLocale(
		(pathname) => urlToContentLocale(pathname.split('/')[1] ?? '') ?? defaultLocale
	);

	const t = $derived(copyFor(data.locale));
	// The hero's Developer / Business switch, once it has scrolled away
	const headerSwitch = $derived(audienceSwitch.present && audienceSwitch.offscreen);
	const audience = $derived(currentAudience());

	// A ?for= in the address picks the side, on every navigation
	watchAudience();
	// Places on each side belong to the page they were on
	afterNavigate(forgetPositions);
	const siteName = $derived(data.siteSettings?.siteName || 'Sailor CMS');
	/** A site path in the current language: `/blog` becomes `/no/blog` in Norwegian. */
	const here = (path: string) => buildLocalePath(path, data.locale);

	const nav = $derived(menuLinks(data.menus.header, here));
	const footerNav = $derived(menuLinks(data.menus.footer, here));
	// GitHub, Discord and the like as just their marks, after the languages
	const social = $derived(socialMarks(data.details?.socialMedia));
	const isDocs = $derived(page.route.id?.includes('/docs') ?? false);
	const current = (href: string) => !href.includes('#') && page.url.pathname.startsWith(href);

	/**
	 * The same page in another language. A post or page goes to its
	 * translation's slug (or the section, when it has none yet); anything else
	 * keeps its path and swaps the prefix.
	 */
	function switchHref(locale: string, translation: LanguageSwitcherTranslation | null) {
		const route = page.route.id ?? '';
		if (route.endsWith('/blog/[slug]'))
			return buildLocaleHref({ locale, translation, section: 'blog' });
		if (route.endsWith('/[...path]')) return buildLocaleHref({ locale, translation });
		const parts = page.url.pathname.split('/').filter(Boolean);
		if (parts[0] && urlToContentLocale(parts[0])) parts.shift();
		return buildLocalePath(`/${parts.join('/')}`, locale) + page.url.search;
	}
</script>

<svelte:document onclickcapture={handleAudienceLinks} />

<!-- The docs get a wider page, header and footer included, for the sidebar and "On this page" -->
<div class={['site', isDocs && 'wide']}>
	<header class={['site-header', headerSwitch && 'switching']}>
		<div class="wrap bar">
			<a href={here('/')} class="brand">
				<SailLogo class="brand-mark" title="" color />
				<span>{siteName}</span>
			</a>
			<nav class="main-nav" aria-label={t.layout.navLabel} {...edit(data.menus.header)}>
				{#each nav as item (item.href)}
					<a
						href={item.href}
						class:external={item.external}
						target={item.newTab ? '_blank' : undefined}
						rel={item.newTab ? 'noopener noreferrer' : undefined}
						aria-current={!item.external && current(item.href) ? 'page' : undefined}
					>
						{item.label}
					</a>
				{/each}
			</nav>
			{#if audienceSwitch.present}
				<div class="header-switch" inert={!headerSwitch} aria-hidden={!headerSwitch}>
					<AudienceSwitch {audience} labels={t.audience} compact />
				</div>
			{/if}
			<nav class="languages" aria-label={t.layout.languageLabel}>
				<LanguageSwitcher
					translations={getCurrentTranslations()}
					currentLocale={data.locale}
					{locales}
					{urlAliases}
					{urlStrategy}
					{defaultLocale}
					buildHref={switchHref}
					compact
				/>
			</nav>
			{#if social.length}
				<ul class="header-social">
					{#each social as link (link.href)}
						<li>
							<a href={link.href} aria-label={link.label} title={link.label}>
								<svg viewBox="0 0 24 24" aria-hidden="true"><path d={link.icon} /></svg>
							</a>
						</li>
					{/each}
				</ul>
			{/if}
		</div>
	</header>

	<main class="site-main">
		{@render children()}
	</main>

	<footer class="site-footer">
		<div class="wrap footer-grid" {...edit(data.details)}>
			<div class="footer-about">
				<a href={here('/')} class="brand">
					<SailLogo class="brand-mark" title="" color />
					<span>{siteName}</span>
				</a>
				{#if data.details?.address}
					<!-- The address is rich text from Site Details -->
					<div class="footer-address" {...edit(data.details, 'address')}>
						{@html data.details?.address}
					</div>
				{:else if data.menus.footer?.text}
					<p class="footer-address" {...edit(data.menus.footer, 'text')}>
						{data.menus.footer.text}
					</p>
				{/if}
				{#if data.details?.email || data.details?.socialMedia?.length}
					<ul class="footer-links">
						{#if data.details?.email}
							<li><a href="mailto:{data.details?.email}">{data.details?.email}</a></li>
						{/if}
						{#each data.details?.socialMedia ?? [] as link (link.url)}
							{@const icon = socialIcon(link.url)}
							<li>
								<a
									href={link.url}
									rel="noopener noreferrer"
									target="_blank"
									class={{ social: icon }}
									aria-label={icon ? link.title : undefined}
									title={icon ? link.title : undefined}
								>
									{#if icon}
										<svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
									{:else}
										{link.title}
									{/if}
								</a>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
			{#if footerNav.length}
				<p class="footer-nav" {...edit(data.menus.footer)}>
					{#each footerNav as item, i (item.href)}
						{#if i}<span aria-hidden="true">·</span>{/if}
						<a
							href={item.href}
							target={item.newTab ? '_blank' : undefined}
							rel={item.newTab ? 'noopener noreferrer' : undefined}
						>
							{item.label}
						</a>
					{/each}
				</p>
			{/if}
		</div>
		<div class="wrap footer-bottom">
			<p>
				{data.details?.footerText || `© ${new Date().getFullYear()} ${siteName}`}
				{#if data.menus.footer?.small_print}
					· <span {...edit(data.menus.footer, 'small_print')}>{data.menus.footer.small_print}</span>
				{/if}
			</p>
			<p class="made-by-line">
				{t.layout.madeBy}
				<a class="made-by" href="https://divint.no" rel="noopener" aria-label="Divint">
					<DivintLogo />
				</a>
			</p>
		</div>
	</footer>
</div>

<Analytics />
<AuthWidget loggedInOnly />

<style>
	.site.wide {
		--wide: 90rem;
	}

	.site {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.site-main {
		flex: 1;
	}

	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		background: color-mix(in oklab, var(--mist) 80%, transparent);
		backdrop-filter: saturate(180%) blur(12px);
		-webkit-backdrop-filter: saturate(180%) blur(12px);
		border-bottom: 1px solid var(--line);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: clamp(1rem, 3vw, 1.5rem);
		height: 3.5rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		flex: none;
		color: var(--ink);
		text-decoration: none;
		font-size: 0.9375rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		white-space: nowrap;
	}

	.brand :global(.brand-mark) {
		width: 1.375rem;
		height: 1.375rem;
		color: var(--ink);
		/* SailLogo's `color` paints the small sail with the admin's teal variable */
		--sidebar-ring: var(--accent);
	}

	/* SailLogo sizes its svg with admin utility classes the site doesn't load */
	.brand :global(.brand-mark svg) {
		display: block;
		width: 100%;
		height: 100%;
	}

	.brand :global(.brand-mark) {
		display: block;
		flex: none;
	}

	.main-nav {
		display: flex;
		gap: clamp(0.85rem, 2.5vw, 1.5rem);
		font-size: 0.875rem;
	}

	/* On phones the external links live in the footer */
	@media (max-width: 30rem) {
		.main-nav a.external {
			display: none;
		}
	}

	.main-nav a {
		color: var(--muted);
		text-decoration: none;
		transition: color 0.15s;
	}

	.main-nav a:hover,
	.main-nav a[aria-current='page'] {
		color: var(--ink);
	}

	/* The switch's copy, sliding in once the hero's has scrolled away */
	.header-switch {
		margin-left: auto;
		opacity: 0;
		visibility: hidden;
		transform: translateY(-6px);
		transition:
			opacity 0.25s ease,
			transform 0.25s ease,
			visibility 0s linear 0.25s;
	}

	.switching .header-switch {
		opacity: 1;
		visibility: visible;
		transform: none;
		transition:
			opacity 0.25s ease,
			transform 0.25s ease;
	}

	/* EN / NO as a segmented toggle, at the far end */
	.languages {
		margin-left: auto;
	}

	.header-switch + .languages {
		margin-left: 0;
	}

	/* GitHub and Discord as just their marks, after the languages */
	.header-social {
		display: flex;
		align-items: center;
		gap: 0.125rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* Closer to the languages than the bar's gap; on phones they live in the footer */
	.languages + .header-social {
		margin-left: -0.5rem;
	}

	@media (max-width: 30rem) {
		.header-social {
			display: none;
		}
	}

	/* Flex all the way down, so no line height pushes the marks off centre */
	.header-social li {
		display: flex;
	}

	.header-social a {
		display: flex;
		align-items: center;
		padding: 0.3rem;
		color: var(--muted);
		transition: color 0.15s;
	}

	.header-social a:hover {
		color: var(--ink);
	}

	.header-social svg {
		display: block;
		width: 1.0625rem;
		height: 1.0625rem;
		fill: currentColor;
	}

	/* Phones have room for one or the other: the switch takes the links' place */
	@media (max-width: 48rem) {
		.main-nav {
			transition: opacity 0.2s ease;
		}

		.site-header:not(.switching) .header-switch {
			display: none;
		}

		.switching .main-nav {
			opacity: 0;
			visibility: hidden;
			width: 0;
			overflow: hidden;
		}
	}

	.languages :global(.sailor-language-switcher) {
		display: inline-flex;
		padding: 3px;
		list-style: none;
		background: var(--subtle);
		border-radius: calc(var(--radius) - 2px);
	}

	.languages :global(.sailor-language-switcher a) {
		display: block;
		padding: 0.375rem 0.5rem;
		border: 0;
		border-radius: calc(var(--radius) - 4px);
		color: var(--muted);
		font: 500 0.75rem/1 var(--font);
		text-decoration: none;
	}

	.languages :global(.sailor-language-switcher a:hover) {
		color: var(--ink);
	}

	.languages :global(.sailor-language-switcher a[aria-current='page']) {
		color: var(--ink);
		background: var(--mist);
		box-shadow: var(--shadow-sm);
	}

	.site-footer {
		margin-top: 4.5rem;
		padding-block: 2rem;
		border-top: 1px solid var(--line);
		font-size: 0.875rem;
		color: var(--muted);
	}

	.footer-grid {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	@media (min-width: 48rem) {
		.footer-grid {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}
	}

	.footer-about {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.footer-links {
		list-style: none;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1rem;
	}

	/* The marks sit a touch apart from the email, if there is one */
	.footer-links:has(.social) {
		align-items: center;
		margin-top: 0.25rem;
	}

	.social {
		display: inline-flex;
		padding: 0.125rem;
	}

	.social svg {
		width: 1.125rem;
		height: 1.125rem;
		fill: currentColor;
	}

	.footer-nav {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.site-footer a:not(.brand, .made-by) {
		color: var(--muted);
		text-decoration: none;
	}

	.site-footer a:not(.brand, .made-by):hover {
		color: var(--ink);
	}

	/* Copyright on the left, who made it on the right */
	.footer-bottom {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 1.5rem;
		margin-top: 1.5rem;
		font-size: var(--step--1);
	}

	.made-by-line {
		display: flex;
		align-items: center;
		gap: 0.5em;
	}

	/* The logo is the link; it lifts a little on hover instead of underlining */
	.made-by {
		display: inline-flex;
		font-size: 1.15em;
		color: var(--ink);
		text-decoration: none;
		transition: opacity 0.15s;
	}

	.made-by:hover {
		opacity: 0.75;
	}
</style>
