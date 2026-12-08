import type { Attachment } from 'svelte/attachments';
import { selectLazyVideos } from './utils/media/selectLazyVideos';

const playWhenVisible = ({ target, isIntersecting }: IntersectionObserverEntry): void => {
	const video = target as HTMLVideoElement;
	if (isIntersecting) {
		video.preload = 'auto';
		void video.play().catch(() => undefined);
	} else {
		video.pause();
	}
};

export const lazyVideo =
	(key: string): Attachment<HTMLElement> =>
	(root) => {
		root.dataset.mediaKey = String(key.length);
		const observer = new IntersectionObserver((entries) => entries.forEach(playWhenVisible), {
			rootMargin: '200px'
		});
		selectLazyVideos(root).forEach((video) => observer.observe(video));
		return () => observer.disconnect();
	};
