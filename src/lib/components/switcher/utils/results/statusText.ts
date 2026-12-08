export const statusText = (status: 'loading' | 'ready' | 'error', count: number): string => {
	if (status === 'loading' && count === 0) return 'Loading';
	if (status === 'error') return 'The index could not be loaded';
	return count === 0 ? 'No results' : `${count} ${count === 1 ? 'result' : 'results'}`;
};
