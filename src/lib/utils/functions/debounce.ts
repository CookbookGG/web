export const debounce = <A extends unknown[]>(
	fn: (...args: A) => void,
	ms: number
): ((...args: A) => void) => {
	const timer: { id?: ReturnType<typeof setTimeout> } = {};
	return (...args) => {
		clearTimeout(timer.id);
		timer.id = setTimeout(() => fn(...args), ms);
	};
};
