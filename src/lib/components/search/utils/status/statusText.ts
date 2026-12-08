export type SearchStatus = 'idle' | 'loading' | 'ready' | 'error';

const countText = (count: number): string =>
	count === 1 ? '1 clip matches' : `${count} clips match`;

export const statusText = (
	status: SearchStatus,
	active: boolean,
	count: number,
	query: string
): string => {
	if (status === 'error') return "Couldn't load search, try again";
	if (!active) return '';
	return status === 'ready' ? `${countText(count)} ${query}`.trim() : 'Loading search…';
};
