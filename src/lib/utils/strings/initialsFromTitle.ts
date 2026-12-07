const words = (title: string): string[] => title.split(/[^\p{L}\p{N}]+/u).filter(Boolean);

const initialsOfWords = (parts: string[]): string =>
	parts.length > 1
		? parts
				.slice(0, 2)
				.map((part) => part[0])
				.join('')
		: (parts[0] ?? '').slice(0, 2);

export const initialsFromTitle = (title: string): string =>
	initialsOfWords(words(title)).toUpperCase();
