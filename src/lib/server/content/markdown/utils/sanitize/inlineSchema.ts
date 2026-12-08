import { defaultSchema } from 'rehype-sanitize';

export const inlineSchema = (tagNames: string[]): typeof defaultSchema => ({
	...defaultSchema,
	tagNames
});
