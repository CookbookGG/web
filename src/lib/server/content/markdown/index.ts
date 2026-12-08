import type { Heading } from '$lib/types/content';
import { once } from '$lib/utils/functions/once';
import type { GlossaryMatcher } from '../glossary/matcher/types';
import { createProcessor } from './processor';

export type RenderedMarkdown = { html: string; headings: Heading[] };

const processor = once(createProcessor);

type ProcessedFile = Awaited<ReturnType<ReturnType<typeof createProcessor>['process']>>;

const collectResult = (file: ProcessedFile): RenderedMarkdown => ({
	html: String(file),
	headings: (file.data as { headings?: Heading[] }).headings ?? []
});

export const renderMarkdown = async (
	md: string,
	glossary?: GlossaryMatcher
): Promise<RenderedMarkdown> => {
	const file = await processor().process({ value: md, data: { glossary } });
	return collectResult(file);
};
