import { isWithinGuide } from './isWithinGuide';

export const isClipsCurrent = (pathname: string, cookbookHref: string): boolean =>
	pathname === cookbookHref || isWithinGuide(pathname, `${cookbookHref}/clips`);
