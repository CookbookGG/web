import type { SwitcherItem } from '../../types';
import { ancestorHrefs } from '../index/trailOf';

export const scopeFor = (items: readonly SwitcherItem[], target: SwitcherItem): SwitcherItem[] => [
	...ancestorHrefs(target.href).flatMap((href) => {
		const ancestor = items.find((item) => item.href === href && item.kind !== 'post');
		return ancestor ? [ancestor] : [];
	}),
	target
];
