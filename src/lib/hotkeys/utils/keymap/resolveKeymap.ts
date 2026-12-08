import { actions, type ActionId } from '../../actions';
import type { Keymap, KeymapOverrides } from '../../types';

const actionIds = Object.keys(actions) as ActionId[];

export const resolveKeymap = (overrides: KeymapOverrides): Keymap =>
	Object.fromEntries(
		actionIds.map((id) => [id, overrides[id] ?? actions[id].defaults])
	) as unknown as Keymap;
