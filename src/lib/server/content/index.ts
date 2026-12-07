import {
	parseRepo,
	readContentFiles,
	validateRepo,
	type ValidRepo
} from '@cookbookgg/content-tools';
import { contentDir, includeDrafts } from 'virtual:content-config';
import type { ContentIndex, Cookbook } from '$lib/types/content';
import { once } from '$lib/utils/functions/once';
import { renderMarkdown, type RenderedMarkdown } from './markdown';
import { buildCookbook } from './tree/buildCookbook';
import { buildIndex } from './tree/buildIndex';
import { buildTree } from './tree/build/buildTree';
import { assertValid } from './validate/assertValid';

type LoadOptions = { includeDrafts: boolean };

const renderAllMarkdown = async (
	repo: ValidRepo,
	options: LoadOptions
): Promise<Record<string, RenderedMarkdown>> => {
	const visible = repo.pages.filter((page) => options.includeDrafts || !page.meta.draft);
	const rendered = await Promise.all(visible.map((page) => renderMarkdown(page.body)));
	return Object.fromEntries(visible.map((page, i) => [page.path, rendered[i]]));
};

const buildCookbooks = (
	repo: ValidRepo,
	rendered: Record<string, RenderedMarkdown>,
	options: LoadOptions
): Cookbook[] =>
	repo.cookbooks.map(({ slug, meta }) =>
		buildCookbook(slug, meta, buildTree(slug, meta, repo, rendered, options.includeDrafts))
	);

export const loadContentFrom = async (
	root: string,
	options: LoadOptions
): Promise<ContentIndex> => {
	const files = await readContentFiles(root);
	const parsed = parseRepo(files);
	const repo = assertValid(validateRepo(parsed));
	const rendered = await renderAllMarkdown(repo, options);
	const cookbooks = buildCookbooks(repo, rendered, options);
	return buildIndex(cookbooks, repo.redirects);
};

export const loadContent = once(() => loadContentFrom(contentDir, { includeDrafts }));
