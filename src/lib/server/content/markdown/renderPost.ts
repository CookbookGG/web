import { once } from '$lib/utils/functions/once';
import type { GlossaryMatcher } from '../glossary/matcher/types';
import { createPostProcessor } from './postProcessor';

const processor = once(createPostProcessor);

export const renderPost = async (md: string, glossary?: GlossaryMatcher): Promise<string> =>
	String(await processor().process({ value: md, data: { glossary } }));
