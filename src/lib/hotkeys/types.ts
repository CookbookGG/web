import type { ActionId } from './actions';

export type KeyCombo = {
	key: string;
	alt: boolean;
	ctrl: boolean;
	meta: boolean;
	shift: boolean;
};

export type ActionDefinition = {
	description: string;
	defaults: readonly string[];
	allowInInput?: boolean;
	allowRepeat?: boolean;
	preventDefault?: boolean;
	fallback?: string;
};

export type Handler = (event?: KeyboardEvent) => boolean | void;

export type Keymap = Readonly<Record<ActionId, readonly string[]>>;

export type KeymapOverrides = Partial<Record<ActionId, string[]>>;

export type Hotkeys = {
	register: (id: ActionId, handler: Handler) => () => void;
	run: (id: ActionId, event?: KeyboardEvent) => boolean;
	handle: (event: KeyboardEvent) => void;
	preload: () => () => void;
};

export type RunAction = (id: ActionId, event?: KeyboardEvent) => boolean;

export type KeymapCore = {
	handle: (event: KeyboardEvent, run: RunAction, replay: boolean) => void;
	keymap: () => Keymap;
	reload: () => void;
};

export type ActionBinding = {
	id: ActionId;
	description: string;
	caps: { apple: string[][]; other: string[][] };
};
