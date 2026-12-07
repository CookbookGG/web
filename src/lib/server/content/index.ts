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
import { buildGuides } from './tree/buildGuides';
import { buildIndex } from './tree/buildIndex';
import { buildSections, isVisible } from './tree/buildSections';
import { assertValid } from './validate/assertValid';

type LoadOptions = { includeDrafts: boolean };

const renderAllMarkdown = async (
	repo: ValidRepo,
	options: LoadOptions
): Promise<Record<string, RenderedMarkdown>> => {
	const visible = repo.sections.filter((section) => isVisible(section, options.includeDrafts));
	const rendered = await Promise.all(visible.map((section) => renderMarkdown(section.body)));
	return Object.fromEntries(visible.map((section, i) => [section.path, rendered[i]]));
};

const buildCookbooks = (
	repo: ValidRepo,
	rendered: Record<string, RenderedMarkdown>,
	options: LoadOptions
): Cookbook[] => {
	const sections = buildSections(repo, rendered, options.includeDrafts);
	return repo.cookbooks.map(({ slug, meta }) =>
		buildCookbook(slug, meta, buildGuides(slug, meta, sections))
	);
};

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
