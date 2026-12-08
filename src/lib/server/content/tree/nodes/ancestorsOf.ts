import type { Folder, Node } from '$lib/types/content';

export const ancestorsOf = (nodes: readonly Node[], path: readonly string[]): Folder[] => {
	const [head, ...rest] = path;
	const match = nodes.find((node) => node.slug === head);
	return match?.kind === 'folder' && rest.length > 0
		? [match, ...ancestorsOf(match.children, rest)]
		: [];
};
