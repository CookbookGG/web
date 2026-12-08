export const RECENT_STORAGE_KEY = 'cookbook:switcher:recent:v1';

const parseStored = (raw: string | null): unknown => {
	try {
		return JSON.parse(raw ?? '[]');
	} catch {
		return [];
	}
};

export const readRecent = (storage: Pick<Storage, 'getItem'> | undefined): string[] => {
	const parsed = parseStored(storage?.getItem(RECENT_STORAGE_KEY) ?? null);
	return Array.isArray(parsed)
		? parsed.filter((entry): entry is string => typeof entry === 'string')
		: [];
};
