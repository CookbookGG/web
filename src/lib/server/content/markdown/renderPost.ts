import { once } from '$lib/utils/functions/once';
import { createPostProcessor } from './postProcessor';

const processor = once(createPostProcessor);

export const renderPost = async (md: string): Promise<string> =>
	String(await processor().process(md));
