const hintElement = (hint: string): HTMLElement => {
	const element = document.createElement('p');
	element.dataset.tooltipHint = '';
	element.textContent = hint;
	return element;
};

export const createTooltipElement = (id: string, html: string, hint?: string): HTMLElement => {
	const element = document.createElement('div');
	element.id = id;
	element.setAttribute('popover', 'manual');
	element.setAttribute('role', 'tooltip');
	element.dataset.tooltip = '';
	element.innerHTML = html;
	if (hint !== undefined) element.append(hintElement(hint));
	return element;
};
