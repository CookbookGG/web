import type { Attachment } from 'svelte/attachments';
import { selectTocLinks } from './utils/dom/selectTocLinks';

const markActive = (root: HTMLElement, id: string): void => {
	root
		.querySelectorAll('[data-toc] a[aria-current]')
		.forEach((link) => link.removeAttribute('aria-current'));
	selectTocLinks(root, id).forEach((link) => link.setAttribute('aria-current', 'location'));
};

export const tocSpy =
	(ids: readonly string[]): Attachment<HTMLElement> =>
	(root) => {
		const observer = new IntersectionObserver(
			(entries) =>
				entries
					.filter(({ isIntersecting }) => isIntersecting)
					.forEach(({ target }) => markActive(root, target.id)),
			{ rootMargin: '0px 0px -70% 0px' }
		);
		ids.flatMap((id) => document.getElementById(id) ?? []).forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	};
