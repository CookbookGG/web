import type { ActionId } from '../../actions';
import type { Keymap } from '../../types';
import { comboId } from '../combo/comboId';
import { parseCombo } from '../combo/parseCombo';

type BoundCombo = readonly [string, ActionId];

const boundCombos = (keymap: Keymap, apple: boolean): BoundCombo[] =>
	(Object.entries(keymap) as [ActionId, readonly string[]][]).flatMap(([id, texts]) =>
		texts.flatMap((text) => {
			const combo = parseCombo(text, apple);
			return combo ? [[comboId(combo), id] as const] : [];
		})
	);

const withBinding = (
	index: ReadonlyMap<string, readonly ActionId[]>,
	[combo, id]: BoundCombo
): ReadonlyMap<string, readonly ActionId[]> =>
	new Map([...index, [combo, [...(index.get(combo) ?? []), id]]]);

export const indexKeymap = (
	keymap: Keymap,
	apple: boolean
): ReadonlyMap<string, readonly ActionId[]> =>
	boundCombos(keymap, apple).reduce(withBinding, new Map());
