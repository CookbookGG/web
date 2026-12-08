const MIN_HEADING_LEVEL = 3;
const MAX_HEADING_LEVEL = 6;
const HEADING_PATTERN = /^h([1-6])$/;

const levelOf = (tagName: string): number | null => {
	const match = HEADING_PATTERN.exec(tagName);
	return match ? Number(match[1]) : null;
};

const clampLevel = (level: number): number =>
	Math.min(MAX_HEADING_LEVEL, Math.max(MIN_HEADING_LEVEL, level));

export const demotedTagName = (tagName: string): string => {
	const level = levelOf(tagName);
	return level === null ? tagName : `h${clampLevel(level)}`;
};
