import { embedUrl } from './embedUrl';

const FRAME_ATTRIBUTES = {
	allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen',
	allowfullscreen: '',
	referrerpolicy: 'strict-origin-when-cross-origin',
	'data-media': 'youtube'
};

const frameSource = ({ dataset }: HTMLAnchorElement): string =>
	embedUrl({ id: dataset.youtubeId ?? '', start: dataset.youtubeStart, list: dataset.youtubeList });

export const createEmbedFrame = (anchor: HTMLAnchorElement): HTMLIFrameElement => {
	const frame = document.createElement('iframe');
	Object.entries({
		...FRAME_ATTRIBUTES,
		src: frameSource(anchor),
		title: anchor.getAttribute('aria-label') ?? 'YouTube video'
	}).forEach(([name, value]) => frame.setAttribute(name, value));
	return frame;
};
