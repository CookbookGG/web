import rehypeSanitize from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { rehypeHeadingIds } from './plugins/rehypeHeadingIds';
import { rehypeMediaAttrs } from './plugins/rehypeMediaAttrs';
import { remarkGif } from './plugins/remarkGif';
import { sanitizeSchema } from './sanitizeSchema';

export const createProcessor = () =>
	unified()
		.use(remarkParse)
		.use(remarkGfm)
		.use(remarkGif)
		.use(remarkRehype)
		.use(rehypeSanitize, sanitizeSchema)
		.use(rehypeHeadingIds)
		.use(rehypeMediaAttrs)
		.use(rehypeStringify);
