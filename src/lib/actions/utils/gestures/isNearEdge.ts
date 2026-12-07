export const isNearEdge = (x: number, viewportWidth: number, guard: number): boolean =>
	x < guard || x > viewportWidth - guard;
