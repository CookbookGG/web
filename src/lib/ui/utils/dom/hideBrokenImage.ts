import type { Attachment } from 'svelte/attachments';

const isBroken = (image: HTMLImageElement): boolean => image.complete && image.naturalWidth === 0;

const hide = (image: HTMLImageElement): void => {
	image.hidden = true;
};

export const hideBrokenImage: Attachment<HTMLImageElement> = (image) => {
	if (isBroken(image)) hide(image);
	const onError = () => hide(image);
	image.addEventListener('error', onError);
	return () => image.removeEventListener('error', onError);
};
