type Status = 'loading' | 'ready' | 'error';

const countText = (count: number): string =>
	count === 0 ? 'No results' : `${count} ${count === 1 ? 'result' : 'results'}`;

const scopePrefix = (scopeTitles: readonly string[]): string =>
	scopeTitles.length === 0 ? '' : `Scope: ${scopeTitles.join(', ')}, `;

export const statusText = (
	status: Status,
	count: number,
	scopeTitles: readonly string[]
): string => {
	if (status === 'loading' && count === 0) return 'Loading';
	if (status === 'error') return 'The index could not be loaded';
	return `${scopePrefix(scopeTitles)}${scopeTitles.length === 0 ? countText(count) : countText(count).toLowerCase()}`;
};
