export const isApplePlatform = (): boolean =>
	typeof document !== 'undefined' && document.documentElement.dataset.platform === 'apple';
