import type { Page } from '$lib/types/posts';

const pageCountOf = (total: number, size: number): number => Math.max(1, Math.ceil(total / size));

const clampPage = (page: number, pageCount: number): number =>
	Math.min(Math.max(1, Math.trunc(page) || 1), pageCount);

export const paginate = <T>(items: readonly T[], page: number, size: number): Page<T> => {
	const pageCount = pageCountOf(items.length, size);
	const current = clampPage(page, pageCount);
	return {
		items: items.slice((current - 1) * size, current * size),
		page: current,
		pageCount,
		total: items.length
	};
};
