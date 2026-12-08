export const selectTocLinks = (root: ParentNode, id: string): HTMLAnchorElement[] =>
	[...root.querySelectorAll<HTMLAnchorElement>('[data-toc] a')].filter(
		(link) => link.hash === `#${id}`
	);
