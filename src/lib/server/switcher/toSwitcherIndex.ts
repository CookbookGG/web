import type { ContentIndex, Cookbook, Node } from '$lib/types/content';
import type { SwitcherCookbook, SwitcherIndex, SwitcherNode } from '$lib/types/switcher';
import { listedCookbooks } from '$lib/server/content/tree/queries';

const toCookbook = ({
	slug,
	title,
	href,
	avatar,
	banner,
	description,
	glossaryCount
}: Cookbook): SwitcherCookbook => ({
	slug,
	title,
	href,
	avatar,
	banner,
	description,
	glossary: glossaryCount > 0 ? true : undefined
});

const toNode = ({ kind, title, href }: Node): SwitcherNode => ({ kind, title, href });

const walk = (nodes: readonly Node[]): SwitcherNode[] =>
	nodes.flatMap((node) =>
		node.kind === 'folder' ? [toNode(node), ...walk(node.children)] : [toNode(node)]
	);

export const toSwitcherIndex = (index: ContentIndex): SwitcherIndex => {
	const listed = listedCookbooks(index);
	return {
		cookbooks: listed.map(toCookbook),
		nodes: listed.flatMap((cookbook) => walk(cookbook.items))
	};
};
