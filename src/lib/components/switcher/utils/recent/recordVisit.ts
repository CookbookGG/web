import { RECENT_STORAGE_KEY } from './readRecent';
import { withVisit } from './withVisit';

const parseStored = (raw: string | null): unknown => {
	try {
		return JSON.parse(raw ?? '[]');
	} catch {
		return [];
	}
};

const entriesOf = (parsed: unknown): string[] =>
	Array.isArray(parsed) ? parsed.filter((entry): entry is string => typeof entry === 'string') : [];

export const recordVisit = (storage: Storage | undefined, href: string): string[] => {
	const recent = withVisit(
		entriesOf(parseStored(storage?.getItem(RECENT_STORAGE_KEY) ?? null)),
		href
	);
	try {
		storage?.setItem(RECENT_STORAGE_KEY, JSON.stringify(recent));
	} catch {
		return recent;
	}
	return recent;
};
