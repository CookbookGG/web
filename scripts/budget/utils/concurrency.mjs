export const limitConcurrency = (limit, task) => {
	const waiting = [];
	let free = limit;
	const acquire = () =>
		free > 0 ? Promise.resolve(free--) : new Promise((resolve) => waiting.push(resolve));
	const release = () => (waiting.length > 0 ? waiting.shift()() : free++);
	return async (...args) => {
		await acquire();
		try {
			return await task(...args);
		} finally {
			release();
		}
	};
};
