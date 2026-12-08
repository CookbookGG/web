import type { Cookbook } from '$lib/types/content';

export const mainFirst = (cookbooks: readonly Cookbook[], slug: string): Cookbook[] => [
	...cookbooks.filter((cookbook) => cookbook.slug === slug),
	...cookbooks.filter((cookbook) => cookbook.slug !== slug)
];
