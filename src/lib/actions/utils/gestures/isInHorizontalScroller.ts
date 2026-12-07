const scrollsHorizontally = (el: Element): boolean =>
	['auto', 'scroll'].includes(getComputedStyle(el).overflowX) && el.scrollWidth > el.clientWidth;

const ancestorsWithin = (el: Element | null, root: Element): Element[] =>
	el === null || el === root ? [] : [el, ...ancestorsWithin(el.parentElement, root)];

export const isInHorizontalScroller = (target: EventTarget | null, root: Element): boolean =>
	target instanceof Element && ancestorsWithin(target, root).some(scrollsHorizontally);
