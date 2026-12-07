type EmbedParams = { id: string; start?: string; list?: string };

const optionalParams = ({ start, list }: Omit<EmbedParams, 'id'>): Record<string, string> => ({
	...(start ? { start } : {}),
	...(list ? { list } : {})
});

export const embedUrl = ({ id, ...optional }: EmbedParams): string =>
	`https://www.youtube-nocookie.com/embed/${id}?${new URLSearchParams({ autoplay: '1', ...optionalParams(optional) })}`;
