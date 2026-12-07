import type { Paragraph, Root } from 'mdast';
import { toString } from 'mdast-util-to-string';
import { visit } from 'unist-util-visit';
import { parseGifDirective } from '../utils/gif';
import { toMediaNode } from '../utils/media';

const isPlainText = (node: Paragraph): boolean =>
	node.children.every(({ type }) => type === 'text' || type === 'link');

export const remarkGif = () => (tree: Root) => {
	visit(tree, 'paragraph', (node, index, parent) => {
		const urls = isPlainText(node) ? parseGifDirective(toString(node)) : null;
		if (urls && parent && index !== undefined) parent.children[index] = toMediaNode(urls);
	});
};
