const EDGE_PADDING = 12;

const scrollContainerOf = (element: Element): HTMLElement | null =>
	element.closest<HTMLElement>('[data-command-results]');

export const scrollOptionIntoView = (list: HTMLElement, id: string): void => {
	const option = list.querySelector(`[id="${id}"]`);
	if (!option) return;
	option.scrollIntoView({ block: 'nearest' });
	const container = scrollContainerOf(option);
	if (!container) return;
	const first = list.firstElementChild;
	const last = list.lastElementChild;
	if (option === first || option.previousElementSibling === first) container.scrollTop = 0;
	if (option === last) container.scrollTop += EDGE_PADDING;
};
