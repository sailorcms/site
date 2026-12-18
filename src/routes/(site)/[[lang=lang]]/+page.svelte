<script lang="ts">
	import HreflangLinks from 'sailorcms/components/sailor/site/HreflangLinks.svelte';
	import { edit } from 'sailorcms/utils/edit';
	import {
		getContentSettings,
		getCurrentTranslations,
		getDefaultLocale
	} from 'sailorcms/utils/i18n';
	import Blocks from '../blocks/Blocks.svelte';
	import { copyFor } from '../copy';

	let { data } = $props();

	const t = $derived(copyFor(data.locale));
	const { urlAliases, urlStrategy } = getContentSettings();
	const defaultLocale = getDefaultLocale();
</script>

<svelte:head>
	{#if data.home}
		<!-- Title, description and social tags from the page's SEO fields -->
		{@html data.metaTags}
	{:else}
		<title>{t.noHome.title}</title>
	{/if}
</svelte:head>

{#if data.home}
	<HreflangLinks
		translations={getCurrentTranslations()}
		{defaultLocale}
		{urlAliases}
		{urlStrategy}
		routeShape="home"
	/>
	<div {...edit(data.home)}>
		<Blocks
			blocks={data.home.blocks ?? []}
			locale={data.locale}
			{t}
			posts={data.posts}
			pageTitle={data.home.title}
		/>
	</div>
{:else}
	<!-- A fresh install: say where the front page comes from -->
	<div class="wrap">
		<header class="page-head">
			<h1>{t.noHome.title}</h1>
			<p class="standfirst">{t.noHome.text}</p>
			<div>
				<a class="button primary" href="/sailor" data-sveltekit-reload>{t.noHome.admin}</a>
			</div>
		</header>
	</div>
{/if}
