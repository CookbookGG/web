import type { ValidRepo } from '@cookbookgg/content-tools';
import { renderMarkdown, type RenderedMarkdown } from '../markdown';
import { matcherFor } from './matcherFor';
import type { LoadOptions, Matchers } from './types';

export const renderAllPages = async (
	repo: ValidRepo,
	matchers: Matchers,
	options: LoadOptions
): Promise<Record<string, RenderedMarkdown>> => {
	const visible = repo.pages.filter((page) => options.includeDrafts || !page.meta.draft);
	const rendered = await Promise.all(
		visible.map((page) =>
			renderMarkdown(page.body, matcherFor(matchers, page.ref.cookbook, page.meta.glossaryLinks))
		)
	);
	return Object.fromEntries(visible.map((page, i) => [page.path, rendered[i]]));
};
