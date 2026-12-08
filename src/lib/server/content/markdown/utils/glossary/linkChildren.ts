import type { ElementContent } from 'hast';
import type { GlossaryMatcher } from '../../../glossary/matcher/types';
import { isUnlinkable } from './isUnlinkable';
import { linkText } from './linkText';

const linkNode =
	(matcher: GlossaryMatcher) =>
	(node: ElementContent): ElementContent[] => {
		if (node.type === 'text') return linkText(node.value, matcher);
		if (node.type !== 'element' || isUnlinkable(node)) return [node];
		return [{ ...node, children: linkChildren(node.children, matcher) }];
	};

export const linkChildren = (
	children: ElementContent[],
	matcher: GlossaryMatcher
): ElementContent[] => children.flatMap(linkNode(matcher));
