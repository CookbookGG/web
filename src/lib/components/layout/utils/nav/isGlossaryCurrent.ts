import { glossaryHref } from '$lib/utils/paths/glossaryHrefs';
import { isWithinGuide } from './isWithinGuide';

export const isGlossaryCurrent = (pathname: string, cookbook: string): boolean =>
	isWithinGuide(pathname, glossaryHref(cookbook));
