export const once = <T>(fn: () => T): (() => T) => {
	const cache: { value?: T; done: boolean } = { done: false };
	return () => {
		if (!cache.done) {
			cache.value = fn();
			cache.done = true;
		}
		return cache.value as T;
	};
};
