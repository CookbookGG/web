const STASH_KEY = 'stashedSrc';

const sourcesOf = (video: HTMLVideoElement): HTMLSourceElement[] =>
	Array.from(video.querySelectorAll('source'));

const stash = (source: HTMLSourceElement): void => {
	source.dataset[STASH_KEY] = source.getAttribute('src') ?? '';
	source.removeAttribute('src');
};

const unstash = (source: HTMLSourceElement): void => {
	source.setAttribute('src', source.dataset[STASH_KEY] ?? '');
	delete source.dataset[STASH_KEY];
};

const isStashed = (source: HTMLSourceElement): boolean => source.dataset[STASH_KEY] !== undefined;

const wasActivated = (video: HTMLVideoElement): boolean => video.preload === 'auto';

export const unloadVideo = (video: HTMLVideoElement): void => {
	if (!wasActivated(video)) return;
	video.pause();
	sourcesOf(video).forEach(stash);
	video.preload = 'none';
	video.load();
};

export const restoreVideo = (video: HTMLVideoElement): void => {
	const stashed = sourcesOf(video).filter(isStashed);
	if (stashed.length === 0) return;
	stashed.forEach(unstash);
	video.load();
};
