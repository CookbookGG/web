import type { YouTubeRef } from '../media/types';
import { isHttpUrl } from '../urls/isHttpUrl';
import { parseStartSeconds } from './parseStartSeconds';

const VIDEO_ID = /^[\w-]{11}$/;
const SHORT_HOST = 'youtu.be';
const LONG_HOSTS = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com']);
const PATH_PREFIXES = new Set(['shorts', 'embed']);

const idFromUrl = (url: URL): string | undefined => {
	const [first, second] = url.pathname.split('/').filter(Boolean);
	if (url.hostname === SHORT_HOST) return first;
	if (first === 'watch') return url.searchParams.get('v') ?? undefined;
	return PATH_PREFIXES.has(first) ? second : undefined;
};

const isYouTubeHost = (hostname: string): boolean =>
	hostname === SHORT_HOST || LONG_HOSTS.has(hostname);

const toRef = (url: string, id: string, params: URLSearchParams): YouTubeRef => ({
	kind: 'youtube',
	url,
	id,
	start: parseStartSeconds(params.get('t') ?? params.get('start')),
	list: params.get('list') ?? undefined
});

export const parseYouTubeUrl = (url: string): YouTubeRef | null => {
	if (!isHttpUrl(url)) return null;
	const parsed = new URL(url);
	const id = isYouTubeHost(parsed.hostname) ? idFromUrl(parsed) : undefined;
	return id !== undefined && VIDEO_ID.test(id) ? toRef(url, id, parsed.searchParams) : null;
};
