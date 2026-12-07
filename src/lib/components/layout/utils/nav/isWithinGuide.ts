export const isWithinGuide = (pathname: string, guideHref: string): boolean =>
	pathname === guideHref || pathname.startsWith(`${guideHref}/`);
