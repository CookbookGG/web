export type AnchorRect = { top: number; bottom: number; left: number };

export type TipSize = { width: number; height: number };

export type ViewportBox = { width: number; height: number; margin: number };

export type Placement = { top: number; left: number; side: 'below' | 'above' };

const clamp = (value: number, min: number, max: number): number =>
	Math.max(min, Math.min(value, max));

export const placeTooltip = (
	anchor: AnchorRect,
	tip: TipSize,
	viewport: ViewportBox,
	gap: number
): Placement => {
	const roomBelow = viewport.height - anchor.bottom - gap;
	const roomAbove = anchor.top - gap;
	const side = roomBelow >= tip.height || roomBelow >= roomAbove ? 'below' : 'above';
	const top = side === 'below' ? anchor.bottom + gap : anchor.top - gap - tip.height;
	return {
		side,
		top: clamp(top, 0, Math.max(0, viewport.height - tip.height)),
		left: clamp(
			anchor.left,
			viewport.margin,
			Math.max(viewport.margin, viewport.width - viewport.margin - tip.width)
		)
	};
};
