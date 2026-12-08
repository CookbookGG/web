export type Lazy<T> = { get: () => T; peek: () => T | undefined };

export const lazy = <T>(factory: () => T): Lazy<T> => {
	const cache: { value?: T; started: boolean } = { started: false };
	return {
		get: () => {
			if (!cache.started) {
				cache.value = factory();
				cache.started = true;
			}
			return cache.value as T;
		},
		peek: () => cache.value
	};
};
