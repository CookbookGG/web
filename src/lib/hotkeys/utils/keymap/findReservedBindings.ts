import type { ActionId } from '../../actions';
import type { KeyCombo, Keymap } from '../../types';
import { comboId } from '../combo/comboId';
import { parseCombo } from '../combo/parseCombo';
import { isReservedCombo } from './isReservedCombo';

export type ReservedBinding = { id: ActionId; combo: string };

export const findReservedBindings = (keymap: Keymap, apple: boolean): ReservedBinding[] =>
	(Object.entries(keymap) as [ActionId, readonly string[]][]).flatMap(([id, texts]) =>
		texts
			.map((text) => parseCombo(text, apple))
			.filter((combo): combo is KeyCombo => combo !== undefined && isReservedCombo(combo, apple))
			.map((combo) => ({ id, combo: comboId(combo) }))
	);
