const figurePattern = /<figure\b[\s\S]*?<\/figure>/;

export const firstMediaFigure = (html: string): string | undefined =>
	html.match(figurePattern)?.[0];
