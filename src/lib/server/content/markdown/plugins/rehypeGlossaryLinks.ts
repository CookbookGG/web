import type { ElementContent, Root } from 'hast';
import type { GlossaryMatcher } from '../../glossary/matcher/types';
import { linkChildren } from '../utils/glossary/linkChildren';

export const rehypeGlossaryLinks = () => (tree: Root, file: { data: Record<string, unknown> }) => {
	const matcher = file.data.glossary as GlossaryMatcher | undefined;
	if (matcher === undefined) return;
	tree.children = linkChildren(tree.children as ElementContent[], matcher);
};
