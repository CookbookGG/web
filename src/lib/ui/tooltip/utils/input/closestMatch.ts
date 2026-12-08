export const closestMatch = (
	target: EventTarget | null,
	selector: string,
	root: HTMLElement
): HTMLAnchorElement | null => {
	const match = target instanceof Element ? target.closest<HTMLAnchorElement>(selector) : null;
	return match !== null && root.contains(match) ? match : null;
};
