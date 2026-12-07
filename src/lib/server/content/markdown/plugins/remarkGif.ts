import type { Root } from 'mdast';
import { toString } from 'mdast-util-to-string';
import { visit } from 'unist-util-visit';
import { parseGifDirective } from '../utils/gif';
import { toMediaNode } from '../utils/media';

export const remarkGif = () => (tree: Root) => {
	visit(tree, 'paragraph', (node, index, parent) => {
		const urls = parseGifDirective(toString(node));
		if (urls && parent && index !== undefined) parent.children[index] = toMediaNode(urls);
	});
};
