import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { rehypeDemoteHeadings } from './plugins/rehypeDemoteHeadings';
import { rehypeGlossaryLinks } from './plugins/rehypeGlossaryLinks';
import { rehypeMediaAttrs } from './plugins/rehypeMediaAttrs';
import { rehypeMediaBlocks } from './plugins/rehypeMediaBlocks';
import { rehypeUgcLinks } from './plugins/rehypeUgcLinks';

export const createPostProcessor = () =>
	unified()
		.use(remarkParse)
		.use(remarkGfm)
		.use(remarkRehype)
		.use(rehypeSanitize, defaultSchema)
		.use(rehypeDemoteHeadings)
		.use(rehypeUgcLinks)
		.use(rehypeMediaBlocks)
		.use(rehypeMediaAttrs)
		.use(rehypeGlossaryLinks)
		.use(rehypeStringify);
