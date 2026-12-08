import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { rehypeDemoteHeadings } from './plugins/rehypeDemoteHeadings';
import { rehypeMediaAttrs } from './plugins/rehypeMediaAttrs';
import { rehypeMediaBlocks } from './plugins/rehypeMediaBlocks';

export const createGlossaryProcessor = () =>
	unified()
		.use(remarkParse)
		.use(remarkGfm)
		.use(remarkRehype)
		.use(rehypeSanitize, defaultSchema)
		.use(rehypeDemoteHeadings)
		.use(rehypeMediaBlocks)
		.use(rehypeMediaAttrs)
		.use(rehypeStringify);
