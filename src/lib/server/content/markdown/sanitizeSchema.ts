import { defaultSchema, type Options } from 'rehype-sanitize';

const attributes = defaultSchema.attributes ?? {};

export const sanitizeSchema: Options = {
	...defaultSchema,
	tagNames: [...(defaultSchema.tagNames ?? []), 'figure', 'video', 'source'],
	attributes: {
		...attributes,
		video: ['muted', 'loop', 'playsInline', 'preload', 'dataLazyVideo', 'dataMedia', 'src'],
		source: ['src', 'type'],
		img: [...(attributes.img ?? []), 'loading', 'decoding', 'width', 'height', 'dataMedia']
	}
};
