import { RECENT_STORAGE_KEY } from './readRecent';

export const writeRecent = (
	storage: Pick<Storage, 'setItem'> | undefined,
	recent: readonly string[]
): void => {
	try {
		storage?.setItem(RECENT_STORAGE_KEY, JSON.stringify(recent));
	} catch {
		return;
	}
};
