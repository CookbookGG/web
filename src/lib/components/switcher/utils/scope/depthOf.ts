import type { SwitcherItem } from '../../types';

export const depthOf = (item: SwitcherItem | undefined): number =>
	item === undefined ? -1 : item.kind === 'cookbook' ? 0 : item.trail.length;
