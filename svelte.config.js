import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const OPTIONAL_ROUTES = ['/[cookbook]/resources'];

const allowUnseenOptionalRoutes = ({ routes, message }) => {
	if (routes.every((route) => OPTIONAL_ROUTES.includes(route))) return;
	throw new Error(message);
};

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({ runtime: 'nodejs22.x' }),
		prerender: {
			handleHttpError: 'fail',
			handleMissingId: 'fail',
			handleEntryGeneratorMismatch: 'fail',
			handleUnseenRoutes: allowUnseenOptionalRoutes
		}
	}
};

export default config;
