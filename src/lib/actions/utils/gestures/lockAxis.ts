import type { Axis, Point } from './types';

export const lockAxis = (start: Point, point: Point, lockDistance: number): Axis | undefined => {
	const dx = Math.abs(point.x - start.x);
	const dy = Math.abs(point.y - start.y);
	return Math.max(dx, dy) < lockDistance ? undefined : dx > dy ? 'x' : 'y';
};
