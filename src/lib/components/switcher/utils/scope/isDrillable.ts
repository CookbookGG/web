import type { SwitcherItem } from '../../types';

export const isDrillable = (item: SwitcherItem): boolean =>
	item.kind === 'cookbook' || item.kind === 'folder';
