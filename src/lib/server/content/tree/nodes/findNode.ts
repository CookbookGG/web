import type { Node } from '$lib/types/content';

export const findNode = (nodes: readonly Node[], path: readonly string[]): Node | undefined => {
	const [head, ...rest] = path;
	const match = nodes.find((node) => node.slug === head);
	if (match === undefined || rest.length === 0) return match;
	return match.kind === 'folder' ? findNode(match.children, rest) : undefined;
};
