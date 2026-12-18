<script lang="ts">
	import type { PageData } from './$types';
	import { buildLocaleHref } from 'sailorcms/utils/i18n';
	import { formatDate, isoDate } from '../../../format';
	import { copyFor } from '../../../copy';
	import { edit } from 'sailorcms/utils/edit';
	import { getImage } from 'sailorcms/utils/files/index';

	const { data }: { data: PageData } = $props();
	const lang = $derived(data.locale);
	const t = $derived(copyFor(data.locale));
	const updated = $derived(
		data.post.updated_at &&
			formatDate(data.post.updated_at, lang) !== formatDate(data.post.created_at, lang)
	);

	// A file field comes as a file id, or as a file object with alt text
	type SiteFile = string | { id: string; alt?: string | null };
	const featured = $derived.by(() => {
		const value = (data.post as { featured_image?: SiteFile | SiteFile[] | null }).featured_image;
		const file = Array.isArray(value) ? value[0] : value;
		return typeof file === 'string' ? { id: file, alt: null } : (file ?? null);
	});
</script>

<svelte:head>
	{@html data.metaTags}
	{@html data.jsonLd}
</svelte:head>

<article class="wrap post" {...edit(data.post)}>
	<header class="page-head">
		{#if data.post.isFallback}<p class="meta">{t.blog.untranslated}</p>{/if}
		<p class="meta">
			<time datetime={isoDate(data.post.created_at)}>
				{formatDate(data.post.created_at, lang)}
			</time>{#if updated}, {t.blog.updated} {formatDate(data.post.updated_at, lang)}{/if}
		</p>
		<h1 {...edit(data.post, 'title')}>{data.post.title}</h1>
		{#if data.post.excerpt}<p class="standfirst" {...edit(data.post, 'excerpt')}>
				{data.post.excerpt}
			</p>{/if}
	</header>

	{#if featured}
		{@const img = getImage(featured.id, {
			widths: [800, 1600],
			aspectRatio: 16 / 9,
			quality: 85,
			format: 'webp',
			sizes: '(max-width: 60rem) 100vw, 60rem'
		})}
		<figure class="featured" {...edit(data.post, 'featured_image')}>
			<img src={img.src} srcset={img.srcset} sizes={img.sizes} alt={featured.alt || ''} />
		</figure>
	{/if}

	{#if data.post.content}
		<div class="prose" {...edit(data.post, 'content')}>{@html data.post.content}</div>
	{/if}

	{#if data.relatedPosts.length > 0}
		<section class="related" aria-labelledby="related-heading">
			<h2 id="related-heading">{t.blog.related}</h2>
			<ul class="entries">
				{#each data.relatedPosts as related (related.id || related.slug)}
					<li class="entry">
						<h3>
							<a
								href={buildLocaleHref({
									locale: data.locale,
									translation: related,
									section: 'blog'
								})}
							>
								{related.title}
							</a>
						</h3>
						{#if related.excerpt}<p>{related.excerpt}</p>{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/if}
</article>

<style>
	.post {
		display: flex;
		flex-direction: column;
	}

	.featured {
		margin: 0 0 2rem;
		max-width: var(--read);
	}

	.featured img {
		display: block;
		width: 100%;
		border-radius: 0.6rem;
	}

	.related {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: var(--read);
		padding-top: clamp(3rem, 8vw, 5rem);
	}

	.related h2 {
		font-size: var(--step-2);
	}
</style>
