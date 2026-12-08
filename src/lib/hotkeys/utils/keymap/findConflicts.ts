import type { ActionId } from '../../actions';
import type { Keymap } from '../../types';
import { indexKeymap } from './indexKeymap';

export type KeymapConflict = { combo: string; actions: ActionId[] };

export const findConflicts = (keymap: Keymap, apple: boolean): KeymapConflict[] =>
	[...indexKeymap(keymap, apple)]
		.filter(([, ids]) => ids.length > 1)
		.map(([combo, ids]) => ({ combo, actions: [...ids] }));
