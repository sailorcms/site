<script lang="ts">
	/** Shell lines in a terminal panel with a copy button; copies them joined, without the prompt. */
	type Labels = { idle: string; done: string; label?: string; aria?: string };

	let {
		lines,
		labels = { idle: 'Copy', done: 'Copied', label: 'Terminal' }
	}: { lines: string[]; labels?: Labels } = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		try {
			await navigator.clipboard.writeText(lines.join('\n'));
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	}
</script>

<div class="code install">
	<div class="code-bar">
		<span class="label">
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d="m4 17 6-6-6-6" /><path d="M12 19h8" />
			</svg>
			{labels.label ?? 'Terminal'}
		</span>
		<button type="button" onclick={copy} aria-label={labels.aria}>
			{#if copied}
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
			{:else}
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<rect width="14" height="14" x="8" y="8" rx="2" /><path
						d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
					/>
				</svg>
			{/if}
			<span aria-live="polite">{copied ? labels.done : labels.idle}</span>
		</button>
	</div>
	<pre><code
			>{#each lines as line, i (i)}<span class="line"
					><span class="prompt" aria-hidden="true">$ </span>{line}</span
				>{/each}</code
		></pre>
</div>

<style>
	.install {
		text-align: left;
	}

	.code-bar {
		justify-content: space-between;
		padding-block: 0.375rem;
		padding-right: 0.375rem;
	}

	.label {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	svg {
		width: 0.875rem;
		height: 0.875rem;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	button {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		height: 1.75rem;
		padding: 0 0.625rem;
		border: 0;
		border-radius: calc(var(--radius) - 3px);
		background: transparent;
		color: var(--deep-muted);
		font: 500 0.75rem/1 var(--font);
		cursor: pointer;
	}

	button:hover {
		background: var(--deep-line);
		color: var(--deep-ink);
	}

	pre {
		font-size: 0.875rem;
	}

	.line {
		display: block;
	}

	.prompt {
		color: var(--deep-muted);
		user-select: none;
	}
</style>
