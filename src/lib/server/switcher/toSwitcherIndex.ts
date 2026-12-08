import type { ContentIndex, Cookbook, Node } from '$lib/types/content';
import type { SwitcherCookbook, SwitcherIndex, SwitcherNode } from '$lib/types/switcher';
import { listedCookbooks } from '$lib/server/content/tree/queries';

const toCookbook = ({
	slug,
	title,
	href,
	avatar,
	banner,
	description
}: Cookbook): SwitcherCookbook => ({ slug, title, href, avatar, banner, description });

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
