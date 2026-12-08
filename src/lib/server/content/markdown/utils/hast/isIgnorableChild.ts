import type { ElementContent } from 'hast';

export const isIgnorableChild = (node: ElementContent): boolean =>
	(node.type === 'text' && node.value.trim() === '') ||
	(node.type === 'element' && node.tagName === 'br');
