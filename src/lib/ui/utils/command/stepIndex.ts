export const stepIndex = (index: number, delta: number, length: number): number =>
	length === 0 ? 0 : (((index + delta) % length) + length) % length;
