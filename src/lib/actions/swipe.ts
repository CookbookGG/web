import type { Attachment } from 'svelte/attachments';
import { classifySwipe } from './utils/gestures/classifySwipe';
import { isInHorizontalScroller } from './utils/gestures/isInHorizontalScroller';
import { isInteractiveField } from './utils/gestures/isInteractiveField';
import { isNearEdge } from './utils/gestures/isNearEdge';
import { lockAxis } from './utils/gestures/lockAxis';
import type { Axis, Point } from './utils/gestures/types';

export type SwipeOptions = {
	onSwipeLeft: () => void;
	onSwipeRight: () => void;
	enabled?: () => boolean;
	minDistance?: number;
	lockDistance?: number;
	edgeGuard?: number;
};

type Gesture = {
	readonly start: Point;
	readonly last: Point;
	readonly axis: Axis | undefined;
	readonly scrollY: number;
};

const pointOf = ({ clientX, clientY }: Touch): Point => ({ x: clientX, y: clientY });

const startsGesture = (
	event: TouchEvent,
	root: HTMLElement,
	{ enabled = () => true, edgeGuard = 24 }: SwipeOptions
): boolean =>
	event.touches.length === 1 &&
	enabled() &&
	!isNearEdge(event.touches[0].clientX, window.innerWidth, edgeGuard) &&
	!isInteractiveField(event.target) &&
	!isInHorizontalScroller(event.target, root);

const begin = (touch: Touch): Gesture => {
	const start = pointOf(touch);
	return { start, last: start, axis: undefined, scrollY: window.scrollY };
};

const advance = (
	gesture: Gesture,
	event: TouchEvent,
	lockDistance: number
): Gesture | undefined => {
	if (event.touches.length !== 1) return undefined;
	const last = pointOf(event.touches[0]);
	const axis = gesture.axis ?? lockAxis(gesture.start, last, lockDistance);
	return axis === 'y' ? undefined : { ...gesture, last, axis };
};

const resolve = (gesture: Gesture, event: TouchEvent, options: SwipeOptions) => {
	const { minDistance = 40, lockDistance = 10, onSwipeLeft, onSwipeRight } = options;
	const end = event.changedTouches[0] ? pointOf(event.changedTouches[0]) : gesture.last;
	const axis = gesture.axis ?? lockAxis(gesture.start, end, lockDistance);
	const direction =
		axis === 'x' && gesture.scrollY === window.scrollY
			? classifySwipe(gesture.start, end, minDistance)
			: undefined;
	if (direction === 'left') onSwipeLeft();
	if (direction === 'right') onSwipeRight();
};

export const swipe =
	(options: SwipeOptions): Attachment<HTMLElement> =>
	(root) => {
		const { lockDistance = 10 } = options;
		let gesture: Gesture | undefined;

		const onStart = (event: TouchEvent) => {
			gesture = startsGesture(event, root, options) ? begin(event.touches[0]) : undefined;
		};
		const onMove = (event: TouchEvent) => {
			gesture = gesture && advance(gesture, event, lockDistance);
		};
		const onEnd = (event: TouchEvent) => {
			if (gesture) resolve(gesture, event, options);
			gesture = undefined;
		};
		const onCancel = () => {
			gesture = undefined;
		};

		const listeners = [
			['touchstart', onStart],
			['touchmove', onMove],
			['touchend', onEnd],
			['touchcancel', onCancel]
		] as const;
		listeners.forEach(([type, handler]) => root.addEventListener(type, handler, { passive: true }));
		return () => listeners.forEach(([type, handler]) => root.removeEventListener(type, handler));
	};
