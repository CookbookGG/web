import type { Element } from 'hast';
import type { YouTubeRef } from '../media/types';
import { thumbnailUrl } from '../youtube/thumbnailUrl';
import { watchUrl } from '../youtube/watchUrl';
import { element } from './element';

const optionalProperties = ({ start, list }: YouTubeRef) => ({
	...(start === undefined ? {} : { dataYoutubeStart: String(start) }),
	...(list === undefined ? {} : { dataYoutubeList: list })
});

const buildPoster = (id: string): Element =>
	element('img', {
		src: thumbnailUrl(id),
		alt: '',
		dataMedia: 'poster',
		referrerPolicy: 'no-referrer'
	});

export const buildYouTubeFacade = (ref: YouTubeRef): Element =>
	element(
		'a',
		{
			href: watchUrl(ref),
			dataMedia: 'youtube',
			dataYoutubeId: ref.id,
			...optionalProperties(ref),
			ariaLabel: 'Play video on YouTube'
		},
		[buildPoster(ref.id)]
	);
