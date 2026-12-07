const preferredTarget = (root: HTMLElement): HTMLElement | null =>
	root.querySelector<HTMLElement>('[aria-current="page"]') ?? root.querySelector<HTMLElement>('a');

export const focusFirst = (root: HTMLElement): void => preferredTarget(root)?.focus();
