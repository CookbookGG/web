import type { Brand } from './brandOf';

export const maskStyle = (brand: Brand): string => {
	const mask = `url(/brands/${brand}.svg) center / contain no-repeat`;
	return `mask: ${mask}; -webkit-mask: ${mask}`;
};
