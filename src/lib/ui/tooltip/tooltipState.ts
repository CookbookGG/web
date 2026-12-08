export type TooltipState = {
	anchor: HTMLAnchorElement | null;
	tip: HTMLElement | null;
	timer: ReturnType<typeof setTimeout> | undefined;
	touch: boolean;
	ticket: number;
	unbind: () => void;
};

export const idleState = (touch: boolean, ticket: number): TooltipState => ({
	anchor: null,
	tip: null,
	timer: undefined,
	touch,
	ticket,
	unbind: () => undefined
});
