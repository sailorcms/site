<script lang="ts">
	import * as env from '$app/env/public';

	// Umami: cookieless visit counting, so no consent banner. Loads only when
	// the script and website ID are set (in production), and only on the public
	// site, since it sits in the site's layout. Umami follows client-side
	// navigation by itself. Same setup as divint.no.
	const src = env.PUBLIC_UMAMI_SRC;
	const id = env.PUBLIC_UMAMI_WEBSITE_ID;
	const domains = env.PUBLIC_UMAMI_DOMAINS;
</script>

<svelte:head>
	{#if src && id}
		<script defer {src} data-website-id={id} data-domains={domains || undefined}></script>
	{/if}
</svelte:head>
