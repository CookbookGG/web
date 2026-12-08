import { MediaQuery } from 'svelte/reactivity';
import { minWidth } from '../utils/media/minWidth';
import type { Breakpoint } from './breakpoints';

const lazyQuery = (breakpoint: Breakpoint): (() => MediaQuery) => {
	const cache: { query?: MediaQuery } = {};
	return () => (cache.query ??= new MediaQuery(minWidth(breakpoint), false));
};

const desktopQuery = lazyQuery('desktop');
const wideQuery = lazyQuery('wide');

export const viewport = {
	get desktop(): boolean {
		return desktopQuery().current;
	},
	get mobile(): boolean {
		return !desktopQuery().current;
	},
	get wide(): boolean {
		return wideQuery().current;
	}
};
