<script lang="ts">
	import type { PageData } from './$types';
	import { buildLocaleHref } from 'sailorcms/utils/i18n';
	import { formatDate, isoDate } from '../../format';
	import { copyFor } from '../../copy';

	const { data }: { data: PageData } = $props();
	const lang = $derived(data.locale);
	const t = $derived(copyFor(data.locale));
</script>

<svelte:head>
	<title>{t.blog.title}</title>
</svelte:head>

<div class="wrap">
	<header class="page-head">
		<h1>{t.blog.title}</h1>
	</header>

	{#if data.posts.length === 0}
		<p class="empty">{t.blog.empty}</p>
	{:else}
		<ol class="entries">
			{#each data.posts as post (post.id || post.slug)}
				<li class="entry dated">
					<time class="meta" datetime={isoDate(post.created_at)}>
						{formatDate(post.created_at, lang)}
					</time>
					<div class="entry-body">
						<h2>
							<a
								href={buildLocaleHref({ locale: data.locale, translation: post, section: 'blog' })}
							>
								{post.title}
							</a>
						</h2>
						{#if post.excerpt}<p>{post.excerpt}</p>{/if}
					</div>
				</li>
			{/each}
		</ol>
	{/if}

	{#if data.pagination && data.pagination.totalPages > 1}
		<nav class="pager" aria-label={t.blog.pagerLabel}>
			{#if data.pagination.hasPreviousPage}
				<a href="?page={data.pagination.page - 1}">{t.blog.newer}</a>
			{:else}<span></span>{/if}
			<span class="meta">{t.pageOf(data.pagination.page, data.pagination.totalPages)}</span>
			{#if data.pagination.hasNextPage}
				<a href="?page={data.pagination.page + 1}">{t.blog.older}</a>
			{:else}<span></span>{/if}
		</nav>
	{/if}
</div>
