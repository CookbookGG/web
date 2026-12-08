const pointerTypeOf = (event: Event): string | undefined =>
	'pointerType' in event ? String(event.pointerType) : undefined;

export const isHoverPointer = (event: Event): boolean => pointerTypeOf(event) === 'mouse';

export const isTouchPointer = (event: Event): boolean => {
	const type = pointerTypeOf(event);
	return type !== undefined && type !== 'mouse';
};

export const needsSecondTap = (touch: boolean, event: MouseEvent, anchor: Element): boolean =>
	touch && event.detail !== 0 && !anchor.hasAttribute('data-tooltip-open');
