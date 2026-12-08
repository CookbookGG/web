type Status = 'loading' | 'ready' | 'error';

const plural = (count: number, one: string, many: string): string =>
	`${count} ${count === 1 ? one : many}`;

const scopeText = (scopeTitles: readonly string[]): string =>
	scopeTitles.length === 0 ? 'all cookbooks' : scopeTitles.join(', ');

export const statusText = (
	status: Status,
	counts: { guides: number; posts: number },
	scopeTitles: readonly string[]
): string => {
	if (status === 'loading' && counts.guides === 0) return 'Loading';
	if (status === 'error') return 'The index could not be loaded';
	const found = `${plural(counts.guides, 'guide', 'guides')}, ${plural(counts.posts, 'post', 'posts')}`;
	return `Scope: ${scopeText(scopeTitles)}, ${found}`;
};
