import type { ContentIndex, Cookbook, Node } from '$lib/types/content';
import type { SwitcherCookbook, SwitcherIndex, SwitcherNode } from '$lib/types/switcher';
import { listedCookbooks } from '$lib/server/content/tree/queries';
import { sortByScore } from '$lib/server/content/tree/size/sortByScore';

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
	const listed = sortByScore(listedCookbooks(index));
	return {
		cookbooks: listed.map(toCookbook),
		nodes: listed.flatMap((cookbook) => walk(cookbook.items))
	};
};
