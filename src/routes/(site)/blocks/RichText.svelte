<script lang="ts">
	import { edit } from 'sailorcms/utils/edit';
	import type { Block } from './types';

	let { block }: { block: Block } = $props();
</script>

<section class="wrap block" {...edit(block)}>
	<div class="prose" {...edit(block, 'content')}>{@html block.content}</div>
</section>
