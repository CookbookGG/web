import type { Element, Root } from 'hast';
import { visit } from 'unist-util-visit';

const UGC_LINK_ATTRS: Element['properties'] = {
	rel: ['nofollow', 'ugc', 'noopener'],
	target: '_blank'
};

export const rehypeUgcLinks = () => (tree: Root) => {
	visit(tree, 'element', (element) => {
		if (element.tagName === 'a') element.properties = { ...element.properties, ...UGC_LINK_ATTRS };
	});
};
