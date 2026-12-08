export const optionId = (listId: string, key: string): string =>
	`${listId}-${key.replace(/[^a-zA-Z0-9_-]/g, '-')}`;
