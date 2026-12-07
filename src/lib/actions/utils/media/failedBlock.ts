const BLOCK = '[data-media]:not([data-media=poster])';

const isFailed = (target: Element): boolean => target.closest('[data-media-error]') !== null;

const wrapInErrorBox = (media: Element): void => {
	const box = document.createElement('div');
	box.dataset.mediaError = '';
	media.replaceWith(box);
	box.append(media);
};

const markBlock = (block: HTMLElement): void => {
	if (block.tagName === 'A') block.dataset.mediaError = '';
	else wrapInErrorBox(block);
};

export const markFailedMedia = (target: EventTarget | null): void => {
	const block =
		target instanceof Element && !isFailed(target) ? target.closest<HTMLElement>(BLOCK) : null;
	if (block) markBlock(block);
};
