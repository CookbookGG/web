export const extensionOf = (url: string): string =>
	new URL(url).pathname.split('.').slice(1).pop()?.toLowerCase() ?? '';
