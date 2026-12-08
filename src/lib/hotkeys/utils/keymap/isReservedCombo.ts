import type { KeyCombo } from '../../types';
import { RESERVED_COMBOS } from '../../reserved';
import { comboId } from '../combo/comboId';
import { parseCombo } from '../combo/parseCombo';

const reservedIds = (apple: boolean): readonly string[] =>
	RESERVED_COMBOS.map((text) => parseCombo(text, apple))
		.filter((combo): combo is KeyCombo => combo !== undefined)
		.map(comboId);

export const isReservedCombo = (combo: KeyCombo, apple: boolean): boolean =>
	reservedIds(apple).includes(comboId(combo));
