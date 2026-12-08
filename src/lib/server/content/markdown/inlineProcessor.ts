import rehypeSanitize from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { inlineSchema } from './utils/sanitize/inlineSchema';

const createInlineProcessor = (tagNames: string[]) =>
	unified()
		.use(remarkParse)
		.use(remarkGfm)
		.use(remarkRehype)
		.use(rehypeSanitize, inlineSchema(tagNames))
		.use(rehypeStringify);

export const createDefinitionProcessor = () =>
	createInlineProcessor(['em', 'strong', 'code', 'del', 'a']);

export const createTooltipProcessor = () => createInlineProcessor(['em', 'strong', 'code', 'del']);
