import type { Point, SwipeDirection } from './types';

export const classifySwipe = (
	start: Point,
	end: Point,
	minDistance: number
): SwipeDirection | undefined => {
	const dx = end.x - start.x;
	return Math.abs(dx) < minDistance ? undefined : dx > 0 ? 'right' : 'left';
};
