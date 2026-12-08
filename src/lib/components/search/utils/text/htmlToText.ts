export const htmlToText = (html: string): string => {
	const template = document.createElement('template');
	template.innerHTML = html;
	return template.content.textContent ?? '';
};
