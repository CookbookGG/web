import { actions, type ActionId } from '../../actions';
import { KEYMAP_STORAGE_KEY } from '../../config';
import type { KeymapOverrides } from '../../types';
import { parseCombo } from '../combo/parseCombo';
import { isApplePlatform } from '../platform/isApplePlatform';
import { isReservedCombo } from './isReservedCombo';

const isActionId = (id: string): id is ActionId => id in actions;

const isUsableCombo = (text: unknown): text is string => {
	if (typeof text !== 'string') return false;
	const apple = isApplePlatform();
	const combo = parseCombo(text, apple);
	return combo !== undefined && !isReservedCombo(combo, apple);
};

const parseStored = (raw: string | null): Record<string, unknown> => {
	try {
		const parsed: unknown = JSON.parse(raw ?? '{}');
		return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
			? (parsed as Record<string, unknown>)
			: {};
	} catch {
		return {};
	}
};

const usableEntries = (stored: Record<string, unknown>): [ActionId, string[]][] =>
	Object.entries(stored)
		.filter(
			(entry): entry is [ActionId, unknown[]] => isActionId(entry[0]) && Array.isArray(entry[1])
		)
		.map(([id, combos]) => [id, combos.filter(isUsableCombo)]);

export const readOverrides = (storage: Pick<Storage, 'getItem'> | undefined): KeymapOverrides => {
	try {
		return Object.fromEntries(
			usableEntries(parseStored(storage?.getItem(KEYMAP_STORAGE_KEY) ?? null))
		);
	} catch {
		return {};
	}
};
