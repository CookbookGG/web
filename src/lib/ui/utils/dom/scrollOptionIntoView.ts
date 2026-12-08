export const scrollOptionIntoView = (list: HTMLElement, id: string): void =>
	list.querySelector(`[id="${id}"]`)?.scrollIntoView({ block: 'nearest' });
