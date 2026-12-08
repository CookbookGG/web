type Status = 'loading' | 'ready' | 'error';

const countText = (count: number): string =>
	count === 0 ? 'no results' : `${count} ${count === 1 ? 'result' : 'results'}`;

const scopeText = (scopeTitles: readonly string[]): string =>
	scopeTitles.length === 0 ? 'all cookbooks' : scopeTitles.join(', ');

export const statusText = (
	status: Status,
	count: number,
	scopeTitles: readonly string[]
): string => {
	if (status === 'loading' && count === 0) return 'Loading';
	if (status === 'error') return 'The index could not be loaded';
	return `Scope: ${scopeText(scopeTitles)}, ${countText(count)}`;
};
