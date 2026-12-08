import type { Keymap } from '../types';
import { findConflicts } from '../utils/keymap/findConflicts';
import { findReservedBindings } from '../utils/keymap/findReservedBindings';

const platforms: readonly boolean[] = [true, false];

export const reportKeymapProblems = (keymap: Keymap): void => {
	platforms.forEach((apple) => {
		const platform = apple ? 'apple' : 'other';
		findConflicts(keymap, apple).forEach((conflict) =>
			console.warn(
				`[hotkeys] ${platform}: ${conflict.combo} is bound to ${conflict.actions.join(', ')}`
			)
		);
		findReservedBindings(keymap, apple).forEach((binding) =>
			console.warn(`[hotkeys] ${platform}: ${binding.combo} for ${binding.id} is a reserved combo`)
		);
	});
};
