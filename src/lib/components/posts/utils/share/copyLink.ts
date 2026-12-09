export const canCopy = (): boolean => navigator.clipboard !== undefined;

export const copyLink = (href: string): Promise<void> =>
	navigator.clipboard.writeText(new URL(href, window.location.origin).href);
