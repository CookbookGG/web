import { version } from '$app/environment';
import type { SwitcherIndex } from '$lib/types/switcher';

let pending: Promise<SwitcherIndex> | undefined;

const fetchIndex = async (): Promise<SwitcherIndex> => {
	const response = await fetch(`/switcher.json?v=${version}`);
	if (!response.ok) throw new Error(`Switcher index request failed: ${response.status}`);
	return (await response.json()) as SwitcherIndex;
};

export const loadSwitcherIndex = (): Promise<SwitcherIndex> => {
	pending ??= fetchIndex().catch((error: unknown) => {
		pending = undefined;
		throw error;
	});
	return pending;
};
