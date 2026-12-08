import type { Node } from '$lib/types/content';
import type { SeeAlso } from '$lib/types/glossary';
import { findNode } from '../../../tree/nodes/findNode';

const toSeeAlso = ({ title, href }: Node): SeeAlso => ({ title, href });

export const resolveSeeAlso = (items: readonly Node[], see: readonly string[]): SeeAlso[] =>
	see.flatMap((path) => {
		const node = findNode(items, path.split('/'));
		return node === undefined ? [] : [toSeeAlso(node)];
	});
