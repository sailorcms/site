import type { RequestHandler } from './$types';
// The brand page, copied from ../profile by `bun run brand:sync`. Its files
// (logos, fonts, colours) are served from static/brand as they are.
import html from '../../../static/brand/index.html?raw';

export const GET: RequestHandler = () =>
	new Response(html, {
		headers: {
			'content-type': 'text/html; charset=utf-8',
			'cache-control': 'public, max-age=600'
		}
	});
