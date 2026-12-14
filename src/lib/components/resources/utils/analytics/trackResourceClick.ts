import { track } from '@vercel/analytics';

export const trackResourceClick = (cookbook: string, resource: string): void =>
	track('resource_click', { cookbook, resource });
