import type { Heading } from '$lib/types/content';
import { once } from '$lib/utils/functions/once';
import { createProcessor } from './processor';
import { isolateGifLines } from './utils/gif';

export type RenderedMarkdown = { html: string; headings: Heading[] };

const processor = once(createProcessor);

type ProcessedFile = Awaited<ReturnType<ReturnType<typeof createProcessor>['process']>>;

const collectResult = (file: ProcessedFile): RenderedMarkdown => ({
	html: String(file),
	headings: (file.data as { headings?: Heading[] }).headings ?? []
});

export const renderMarkdown = async (md: string): Promise<RenderedMarkdown> => {
	const isolated = isolateGifLines(md);
	const file = await processor().process(isolated);
	return collectResult(file);
};
