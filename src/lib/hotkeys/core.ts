import { actions, type ActionId } from './actions';
import { KEYMAP_STORAGE_KEY } from './config';
import type { ActionDefinition, Keymap, KeymapCore, RunAction } from './types';
import { comboId } from './utils/combo/comboId';
import { comboOfEvent } from './utils/combo/comboOfEvent';
import { isTypingTarget } from './utils/events/isTypingTarget';
import { isIgnorableEvent, shouldSkipEvent } from './utils/events/shouldSkipEvent';
import { indexKeymap } from './utils/keymap/indexKeymap';
import { resolveKeymap } from './utils/keymap/resolveKeymap';
import { isApplePlatform } from './utils/platform/isApplePlatform';
import { safeLocalStorage } from '$lib/utils/storage/safeLocalStorage';

type KeymapState = { keymap: Keymap; index: ReadonlyMap<string, readonly ActionId[]> };

const definitionOf = (id: ActionId): ActionDefinition => actions[id];

const isEligible = (id: ActionId, event: KeyboardEvent): boolean => {
	const definition = definitionOf(id);
	return (
		(definition.allowInInput === true || !isTypingTarget(event.target)) &&
		(!event.repeat || definition.allowRepeat === true)
	);
};

const stateOf = (keymap: Keymap): KeymapState => {
	if (import.meta.env.DEV)
		void import('./dev/reportKeymapProblems').then((module) => module.reportKeymapProblems(keymap));
	return { keymap, index: indexKeymap(keymap, isApplePlatform()) };
};

const hasStoredOverrides = (): boolean => {
	try {
		return safeLocalStorage()?.getItem(KEYMAP_STORAGE_KEY) != null;
	} catch {
		return false;
	}
};

const loadOverriddenState = async (): Promise<KeymapState> => {
	const { readOverrides } = await import('./utils/keymap/readOverrides');
	return stateOf(resolveKeymap(readOverrides(safeLocalStorage())));
};

export const createCore = (): KeymapCore => {
	let state: KeymapState | undefined;

	const build = (): KeymapState => {
		const initial = stateOf(resolveKeymap({}));
		if (hasStoredOverrides())
			void loadOverriddenState().then((overridden) => {
				state = overridden;
			});
		return initial;
	};

	const current = (): KeymapState => (state ??= build());

	const shouldPreventDefault = (id: ActionId): boolean => definitionOf(id).preventDefault !== false;

	const handle = (event: KeyboardEvent, run: RunAction, replay: boolean): void => {
		if (replay ? isIgnorableEvent(event) : shouldSkipEvent(event)) return;
		const combo = comboOfEvent(event);
		if (!combo) return;
		const candidates = current().index.get(comboId(combo)) ?? [];
		const handledId = candidates.filter((id) => isEligible(id, event)).find((id) => run(id, event));
		if (handledId !== undefined && shouldPreventDefault(handledId)) event.preventDefault();
	};

	return {
		handle,
		keymap: () => current().keymap,
		reload: () => {
			state = undefined;
		}
	};
};
