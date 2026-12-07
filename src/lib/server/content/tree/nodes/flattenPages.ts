import type { Node, Section } from '$lib/types/content';

export const flattenPages = (nodes: readonly Node[]): Section[] =>
	nodes.flatMap((node) => (node.kind === 'folder' ? flattenPages(node.children) : [node]));
