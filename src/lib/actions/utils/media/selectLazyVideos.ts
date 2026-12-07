export const selectLazyVideos = (root: ParentNode): HTMLVideoElement[] =>
	Array.from(root.querySelectorAll<HTMLVideoElement>('video[data-lazy-video]'));
