import type { Element, ElementContent } from 'hast';

const elementNamed = (node: ElementContent, tagName: string): Element | null =>
	node.type === 'element' && node.tagName === tagName ? node : null;

const stringProperty = (element: Element, name: string): string | undefined => {
	const value = element.properties[name];
	return typeof value === 'string' ? value : undefined;
};

const isAutolink = (element: Element, href: string): boolean =>
	element.children.length === 1 &&
	element.children[0].type === 'text' &&
	element.children[0].value === href;

export const imageSource = (node: ElementContent): { src: string; alt: string } | null => {
	const image = elementNamed(node, 'img');
	const src = image ? stringProperty(image, 'src') : undefined;
	return image && src !== undefined ? { src, alt: stringProperty(image, 'alt') ?? '' } : null;
};

export const autolinkHref = (node: ElementContent): string | null => {
	const anchor = elementNamed(node, 'a');
	const href = anchor ? stringProperty(anchor, 'href') : undefined;
	return anchor && href !== undefined && isAutolink(anchor, href) ? href : null;
};
