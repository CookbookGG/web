import { resourcesHref } from '$lib/utils/paths/resourcesHrefs';
import { isWithinGuide } from './isWithinGuide';

export const isResourcesCurrent = (pathname: string, cookbook: string): boolean =>
	isWithinGuide(pathname, resourcesHref(cookbook));
