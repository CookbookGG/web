import type { Root } from 'hast';
import { visit } from 'unist-util-visit';
import { demotedTagName } from '../utils/hast/demotedTagName';

export const rehypeDemoteHeadings = () => (tree: Root) => {
	visit(tree, 'element', (element) => {
		element.tagName = demotedTagName(element.tagName);
	});
};
