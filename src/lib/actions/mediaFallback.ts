import type { Attachment } from 'svelte/attachments';
import { markFailedMedia } from './utils/media/failedBlock';
import { selectBrokenImages } from './utils/media/selectBrokenImages';

const onError = (event: Event): void => markFailedMedia(event.target);

export const mediaFallback =
	(key: string): Attachment<HTMLElement> =>
	(root) => {
		root.dataset.fallbackKey = String(key.length);
		root.addEventListener('error', onError, true);
		selectBrokenImages(root).forEach(markFailedMedia);
		return () => root.removeEventListener('error', onError, true);
	};
