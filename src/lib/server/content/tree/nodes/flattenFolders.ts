import type { Folder, Node } from '$lib/types/content';

export const flattenFolders = (nodes: readonly Node[]): Folder[] =>
	nodes.flatMap((node) => (node.kind === 'folder' ? [node, ...flattenFolders(node.children)] : []));
