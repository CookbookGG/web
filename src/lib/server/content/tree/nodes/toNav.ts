import type { Folder, NavFolder, NavNode, Node } from '$lib/types/content';

export const toNavFolder = (folder: Folder): NavFolder => ({
	kind: 'folder',
	slug: folder.slug,
	title: folder.title,
	href: folder.href,
	description: folder.description,
	children: folder.children.map(toNavNode)
});

export const toNavNode = (node: Node): NavNode =>
	node.kind === 'folder'
		? toNavFolder(node)
		: { kind: 'page', slug: node.slug, title: node.title, href: node.href };
