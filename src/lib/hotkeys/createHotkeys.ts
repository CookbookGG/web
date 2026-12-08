import { actions, type ActionId } from './actions';
import type { ActionDefinition, Handler, Hotkeys, KeymapCore } from './types';
import { looksLikeDefaultHotkey } from './utils/events/looksLikeDefaultHotkey';

type HandlerMap = ReadonlyMap<ActionId, readonly Handler[]>;

const PRELOAD_DELAY_MS = 300;

const definitionOf = (id: ActionId): ActionDefinition => actions[id];

const isActionId = (id: string | undefined): id is ActionId => id !== undefined && id in actions;

const withHandler = (handlers: HandlerMap, id: ActionId, handler: Handler): HandlerMap =>
	new Map([...handlers, [id, [handler, ...(handlers.get(id) ?? [])]]]);

const withoutHandler = (handlers: HandlerMap, id: ActionId, handler: Handler): HandlerMap =>
	new Map([...handlers, [id, (handlers.get(id) ?? []).filter((entry) => entry !== handler)]]);

export const createHotkeys = (): Hotkeys => {
	let handlers: HandlerMap = new Map();
	let core: KeymapCore | undefined;
	let loading: Promise<KeymapCore> | undefined;

	const loadCore = (): Promise<KeymapCore> =>
		(loading ??= import('./core').then((module) => (core = module.createCore())));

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

	const replayWhenLoaded = (event: KeyboardEvent): void => {
		const expected = looksLikeDefaultHotkey(event);
		if (expected) event.preventDefault();
		void loadCore().then((loaded) => loaded.handle(event, run, expected));
	};

	const handle = (event: KeyboardEvent): void => {
		if (core) core.handle(event, run, false);
		else if (!event.defaultPrevented) replayWhenLoaded(event);
	};

	return {
		register,
		run,
		handle,
		preload: () => {
			const timer = setTimeout(loadCore, PRELOAD_DELAY_MS);
			return () => clearTimeout(timer);
		}
	};
};
