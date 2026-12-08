export const withVisit = (recent: readonly string[], href: string, max = 8): string[] =>
	[href, ...recent.filter((entry) => entry !== href)].slice(0, max);
