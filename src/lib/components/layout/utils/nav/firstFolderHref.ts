import type { NavNode } from '$lib/types/content';

export const firstFolderHref = (nodes: readonly NavNode[]): string | undefined =>
	nodes.find((node) => node.kind === 'folder')?.href;
