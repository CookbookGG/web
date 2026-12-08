import type { ContentIndex, Cookbook } from '$lib/types/content';
import { flattenFolders } from './flattenFolders';
import { flattenPages } from './flattenPages';

export type NodeParams = { cookbook: string; path: string };

const segmentsOf = (path: string): string[] => path.split('/').filter(Boolean);

const distinctParams = (params: NodeParams[]): NodeParams[] => [
	...new Map(params.map((param) => [`${param.cookbook}/${param.path}`, param])).values()
];

const nodeParams = (cookbook: Cookbook): NodeParams[] =>
	[...flattenFolders(cookbook.items), ...flattenPages(cookbook.items)].map(({ href }) => ({
		cookbook: cookbook.slug,
		path: segmentsOf(href).slice(1).join('/')
	}));

const redirectParams = (index: ContentIndex): NodeParams[] =>
	index.redirects
		.map(({ from }) => segmentsOf(from))
		.filter((segments) => segments.length >= 2)
		.map(([cookbook, ...rest]) => ({ cookbook, path: rest.join('/') }));

export const listNodeParams = (index: ContentIndex): NodeParams[] =>
	distinctParams([...index.cookbooks.flatMap(nodeParams), ...redirectParams(index)]);
