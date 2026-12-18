<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import { buildLocaleHref } from 'sailorcms/utils/i18n';
	import { formatDate, isoDate } from '../format';
	import type { Block } from './types';

	type Post = {
		id: string;
		slug: string;
		title: string;
		excerpt?: string | null;
		created_at?: string | number | Date | null;
	};

	let { block, posts, locale }: { block: Block; posts: Post[]; locale: string } = $props();
</script>

<!-- Nothing to show until there are posts -->
{#if posts.length}
	<section class="section" {...edit(block)}>
		<div class="wrap">
			{#if block.eyebrow || block.title}
				<header class="section-head">
					{#if block.eyebrow}<p class="eyebrow" {...edit(block, 'eyebrow')}>{block.eyebrow}</p>{/if}
					{#if block.title}<h2 class="section-title" {...edit(block, 'title')}>
							{block.title}
						</h2>{/if}
				</header>
			{/if}
			<ol class="entries">
				{#each posts as post (post.id)}
					<li class="entry dated">
						<time class="meta" datetime={isoDate(post.created_at)}>
							{formatDate(post.created_at, locale)}
						</time>
						<div class="entry-body">
							<h3>
								<a href={buildLocaleHref({ locale, translation: post, section: 'blog' })}>
									{post.title}
								</a>
							</h3>
							{#if post.excerpt}<p>{post.excerpt}</p>{/if}
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</section>
{/if}
