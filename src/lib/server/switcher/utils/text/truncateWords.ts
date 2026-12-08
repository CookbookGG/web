export const truncateWords = (text: string, max: number): string => {
	if (text.length <= max) return text;
	const cut = text.slice(0, max);
	const boundary = cut.lastIndexOf(' ');
	return `${(boundary > 0 ? cut.slice(0, boundary) : cut).replace(/[\s.,;:!?-]+$/, '')}…`;
};
