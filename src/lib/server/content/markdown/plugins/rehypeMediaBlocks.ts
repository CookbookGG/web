import type { Element, Root } from 'hast';
import { visit } from 'unist-util-visit';
import { buildFigure } from '../utils/hast/buildFigure';
import { collectMediaRefs } from '../utils/media/collectMediaRefs';

const replaceWithFigure = (paragraph: Element, index: number, parent: Element | Root): void => {
	const refs = collectMediaRefs(paragraph);
	if (refs) parent.children[index] = buildFigure(refs);
};

export const rehypeMediaBlocks = () => (tree: Root) => {
	visit(tree, 'element', (node, index, parent) => {
		if (node.tagName === 'p' && parent && index !== undefined)
			replaceWithFigure(node, index, parent);
	});
};
