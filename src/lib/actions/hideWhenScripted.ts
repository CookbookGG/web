import type { Attachment } from 'svelte/attachments';

export const hideWhenScripted: Attachment<HTMLElement> = (element) => {
	element.hidden = true;
	return () => {
		element.hidden = false;
	};
};
