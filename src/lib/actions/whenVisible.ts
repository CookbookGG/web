import type { Attachment } from 'svelte/attachments';

const ROOT_MARGIN = '800px';

export const whenVisible =
	(key: number, onVisible: () => void): Attachment<HTMLElement> =>
	(element) => {
		element.dataset.visibleKey = String(key);
		const observer = new IntersectionObserver(
			(entries) => entries.some((entry) => entry.isIntersecting) && onVisible(),
			{ rootMargin: ROOT_MARGIN }
		);
		observer.observe(element);
		return () => observer.disconnect();
	};
