import type { Attachment } from 'svelte/attachments';
import { createEmbedFrame } from './utils/youtube/createEmbedFrame';
import { isPlainPrimaryClick } from './utils/youtube/isPlainPrimaryClick';

const facadeOf = (event: MouseEvent): HTMLAnchorElement | null =>
	(event.target as Element).closest<HTMLAnchorElement>('a[data-media=youtube]');

const play = (event: MouseEvent): void => {
	const anchor = isPlainPrimaryClick(event) ? facadeOf(event) : null;
	if (!anchor) return;
	event.preventDefault();
	anchor.replaceWith(createEmbedFrame(anchor));
};

export const youtubeFacade: Attachment<HTMLElement> = (root) => {
	root.addEventListener('click', play);
	return () => root.removeEventListener('click', play);
};
