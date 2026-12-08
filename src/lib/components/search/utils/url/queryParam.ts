import { replaceState } from '$app/navigation';

const PARAM = 'q';

export const readQueryParam = (): string => new URL(location.href).searchParams.get(PARAM) ?? '';

const withQuery = (href: string, query: string): URL => {
	const url = new URL(href);
	if (query === '') url.searchParams.delete(PARAM);
	else url.searchParams.set(PARAM, query);
	return url;
};

export const writeQueryParam = (query: string): void => {
	if (readQueryParam() !== query) replaceState(withQuery(location.href, query), {});
};
