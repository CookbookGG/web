import { actions, type ActionId } from './actions';
import { KEYMAP_STORAGE_KEY } from './config';
import type { ActionDefinition, Handler, Hotkeys, Keymap } from './types';
import { comboId } from './utils/combo/comboId';
import { comboOfEvent } from './utils/combo/comboOfEvent';
import { isTypingTarget } from './utils/events/isTypingTarget';
import { shouldSkipEvent } from './utils/events/shouldSkipEvent';
import { indexKeymap } from './utils/keymap/indexKeymap';
import { resolveKeymap } from './utils/keymap/resolveKeymap';
import { isApplePlatform } from './utils/platform/isApplePlatform';
import { safeLocalStorage } from '$lib/utils/storage/safeLocalStorage';

type HandlerMap = ReadonlyMap<ActionId, readonly Handler[]>;
type KeymapState = { keymap: Keymap; index: ReadonlyMap<string, readonly ActionId[]> };

const definitionOf = (id: ActionId): ActionDefinition => actions[id];

const isActionId = (id: string | undefined): id is ActionId => id !== undefined && id in actions;

const withHandler = (handlers: HandlerMap, id: ActionId, handler: Handler): HandlerMap =>
	new Map([...handlers, [id, [handler, ...(handlers.get(id) ?? [])]]]);

const withoutHandler = (handlers: HandlerMap, id: ActionId, handler: Handler): HandlerMap =>
	new Map([...handlers, [id, (handlers.get(id) ?? []).filter((entry) => entry !== handler)]]);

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

export const createHotkeys = (): Hotkeys => {
	let handlers: HandlerMap = new Map();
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

	const register = (id: ActionId, handler: Handler): (() => void) => {
		handlers = withHandler(handlers, id, handler);
		return () => {
			handlers = withoutHandler(handlers, id, handler);
		};
	};

	const run = (id: ActionId, event?: KeyboardEvent): boolean => {
		const handled = (handlers.get(id) ?? []).some((handler) => handler(event) !== false);
		const fallback = definitionOf(id).fallback;
		return handled || (isActionId(fallback) && run(fallback, event));
	};

	const shouldPreventDefault = (id: ActionId): boolean => {
		return definitionOf(id).preventDefault !== false;
	};

	const handle = (event: KeyboardEvent): void => {
		if (shouldSkipEvent(event)) return;
		const combo = comboOfEvent(event);
		if (!combo) return;
		const candidates = current().index.get(comboId(combo)) ?? [];
		const handledId = candidates.filter((id) => isEligible(id, event)).find((id) => run(id, event));
		if (handledId !== undefined && shouldPreventDefault(handledId)) event.preventDefault();
	};

	return {
		register,
		run,
		handle,
		keymap: () => current().keymap,
		reload: () => {
			state = undefined;
		}
	};
};
