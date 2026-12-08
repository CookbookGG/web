import { json } from '@sveltejs/kit';
import { loadContent } from '$lib/server/content';
import { toSwitcherIndex } from '$lib/server/switcher/toSwitcherIndex';

export const prerender = true;

export const GET = async () => json(toSwitcherIndex(await loadContent()));
