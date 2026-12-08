import { goto } from '$app/navigation';

export const goToHref = (href: string): Promise<void> => goto(href);

export const openInNewTab = (href: string): void => {
	window.open(href, '_blank', 'noopener');
};
