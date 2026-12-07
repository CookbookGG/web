import type { Element, Root } from 'hast';
import { visit } from 'unist-util-visit';

type Attributes = Element['properties'];

const IMAGE_ATTRS: Attributes = { loading: 'lazy', decoding: 'async', dataMedia: 'image' };

const VIDEO_ATTRS: Attributes = {
	preload: 'none',
	muted: true,
	loop: true,
	playsInline: true,
	dataLazyVideo: true,
	dataMedia: 'video'
};

const attrsFor = (tagName: string): Attributes | undefined =>
	tagName === 'img' ? IMAGE_ATTRS : tagName === 'video' ? VIDEO_ATTRS : undefined;

export const rehypeMediaAttrs = () => (tree: Root) => {
	visit(tree, 'element', (element) => {
		const attrs = attrsFor(element.tagName);
		if (attrs) element.properties = { ...element.properties, ...attrs };
	});
};
