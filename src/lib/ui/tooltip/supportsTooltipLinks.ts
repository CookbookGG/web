export const supportsTooltipLinks = (): boolean =>
	typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype;
