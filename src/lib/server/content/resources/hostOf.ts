export const hostOf = (url: string): string => new URL(url).hostname.replace(/^www\./, '');
