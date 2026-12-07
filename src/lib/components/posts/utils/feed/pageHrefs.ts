import type { PaginationPage } from '$lib/ui';
import { pageWindow } from '$lib/utils/arrays/pageWindow';

export type PageHrefs = { prev?: string; next?: string; pages: PaginationPage[] };

export const pageHrefs = (
	current: number,
	pageCount: number,
	hrefOf: (page: number) => string
): PageHrefs => ({
	prev: current > 1 ? hrefOf(current - 1) : undefined,
	next: current < pageCount ? hrefOf(current + 1) : undefined,
	pages: pageWindow(current, pageCount).map((n) => ({
		href: hrefOf(n),
		label: String(n),
		current: n === current
	}))
});
