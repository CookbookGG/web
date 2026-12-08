import type { YouTubeRef } from '../media/types';

const queryOf = ({ id, start, list }: YouTubeRef): URLSearchParams =>
	new URLSearchParams({
		v: id,
		...(start === undefined ? {} : { t: String(start) }),
		...(list === undefined ? {} : { list })
	});

export const watchUrl = (ref: YouTubeRef): string =>
	`https://www.youtube.com/watch?${queryOf(ref)}`;
