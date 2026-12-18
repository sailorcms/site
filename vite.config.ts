import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sailor } from 'sailorcms/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(), sailor(), sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: true,
				experimental: {
					async: true
				}
			},
			adapter: adapter(),
			preprocess: vitePreprocess({ script: true }),
			experimental: {
				remoteFunctions: true
			}
		})
	]
});
