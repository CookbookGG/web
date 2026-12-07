export const selectBrokenImages = (root: ParentNode): HTMLImageElement[] =>
	Array.from(root.querySelectorAll<HTMLImageElement>('img[data-media]')).filter(
		({ complete, naturalWidth }) => complete && naturalWidth === 0
	);
