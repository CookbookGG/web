import type { KeyCombo } from '../../types';
import { dropsShift } from './dropsShift';

const modifierNames = (combo: KeyCombo): string[] =>
	[
		combo.alt && 'alt',
		combo.ctrl && 'ctrl',
		combo.meta && 'meta',
		combo.shift && !dropsShift(combo.key) && 'shift'
	].filter((name): name is string => typeof name === 'string');

export const comboId = (combo: KeyCombo): string => [...modifierNames(combo), combo.key].join('+');
