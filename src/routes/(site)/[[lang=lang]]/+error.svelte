<script lang="ts">
	import { page } from '$app/state';
	import { buildLocaleHomeHref } from 'sailorcms/utils/i18n';
	import { copyFor } from '../copy';

	// The layout's data is here when the layout itself loaded; English otherwise
	const locale = $derived((page.data.locale as string | undefined) ?? 'en');
	const t = $derived(copyFor(locale).error);
	const missing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{missing ? t.missingTitle : t.brokenTitle}</title>
</svelte:head>

<div class="wrap">
	<header class="page-head">
		<p class="meta">{t.label(page.status)}</p>
		<h1>{missing ? t.missingHeading : t.brokenHeading}</h1>
		<p class="standfirst">{missing ? t.missingText : t.brokenText}</p>
		<div>
			<a class="button primary" href={buildLocaleHomeHref(locale)}>{t.home}</a>
		</div>
	</header>
</div>
