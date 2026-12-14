import type { Attachment } from 'svelte/attachments';
import { selectLazyVideos } from './utils/media/selectLazyVideos';
import { restoreVideo, unloadVideo } from './utils/media/videoSources';

const NEAR_MARGIN = '200px';
const FAR_MARGIN = '150% 0px';

const playWhenVisible = ({ target, isIntersecting }: IntersectionObserverEntry): void => {
	const video = target as HTMLVideoElement;
	if (isIntersecting) {
		video.preload = 'auto';
		void video.play().catch(() => undefined);
	} else {
		video.pause();
	}
};

const keepLoadedWhenClose = ({ target, isIntersecting }: IntersectionObserverEntry): void =>
	isIntersecting
		? restoreVideo(target as HTMLVideoElement)
		: unloadVideo(target as HTMLVideoElement);

const observe = (
	videos: readonly HTMLVideoElement[],
	onEntries: (entry: IntersectionObserverEntry) => void,
	rootMargin: string
): IntersectionObserver => {
	const observer = new IntersectionObserver((entries) => entries.forEach(onEntries), {
		rootMargin
	});
	videos.forEach((video) => observer.observe(video));
	return observer;
};

export const lazyVideo =
	(key: string): Attachment<HTMLElement> =>
	(root) => {
		root.dataset.mediaKey = String(key.length);
		const videos = selectLazyVideos(root);
		const observers = [
			observe(videos, playWhenVisible, NEAR_MARGIN),
			observe(videos, keepLoadedWhenClose, FAR_MARGIN)
		];
		return () => observers.forEach((observer) => observer.disconnect());
	};
