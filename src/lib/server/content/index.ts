import {
	parseRepo,
	readContentFiles,
	validateRepo,
	type ValidRepo
} from '@cookbookgg/content-tools';
import { contentDir, includeDrafts } from 'virtual:content-config';
import type { ContentIndex, Cookbook } from '$lib/types/content';
import type { Post } from '$lib/types/posts';
import { once } from '$lib/utils/functions/once';
import type { RenderedMarkdown } from './markdown';
import { buildCookbook } from './tree/buildCookbook';
import { buildIndex } from './tree/buildIndex';
import { buildTree } from './tree/build/buildTree';
import { buildFeeds } from './posts/buildFeeds';
import { buildGlossaries } from './glossary/buildGlossaries';
import { buildMatchers } from './glossary/buildMatchers';
import { buildResources } from './resources/buildResources';
import { renderAllPages } from './render/renderAllPages';
import { renderAllPosts } from './render/renderAllPosts';
import type { LoadOptions } from './render/types';
import { assertValid } from './validate/assertValid';

const glossaryCountOf = (repo: ValidRepo, cookbook: string): number =>
	repo.glossaries.find((glossary) => glossary.cookbook === cookbook)?.meta.terms.length ?? 0;

const resourceCountOf = (repo: ValidRepo, cookbook: string): number =>
	repo.resources.find((resources) => resources.cookbook === cookbook)?.meta.resources.length ?? 0;

const buildCookbooks = (
	repo: ValidRepo,
	rendered: Record<string, RenderedMarkdown>,
	feeds: Record<string, Post[]>,
	options: LoadOptions
): Cookbook[] =>
	repo.cookbooks.map(({ slug, meta }) =>
		buildCookbook(
			slug,
			meta,
			buildTree(slug, meta, repo, rendered, options.includeDrafts),
			feeds[slug]?.length ?? 0,
			glossaryCountOf(repo, slug),
			resourceCountOf(repo, slug)
		)
	);

export const loadContentFrom = async (
	root: string,
	options: LoadOptions
): Promise<ContentIndex> => {
	const files = await readContentFiles(root);
	const parsed = parseRepo(files);
	const repo = assertValid(validateRepo(parsed));
	const matchers = buildMatchers(repo);
	const [rendered, entries] = await Promise.all([
		renderAllPages(repo, matchers, options),
		renderAllPosts(repo, matchers, options)
	]);
	const feeds = buildFeeds(entries);
	const cookbooks = buildCookbooks(repo, rendered, feeds, options);
	const glossaries = await buildGlossaries(repo, cookbooks);
	return buildIndex(cookbooks, repo.redirects, feeds, glossaries, buildResources(repo));
};

export const loadContent = once(() => loadContentFrom(contentDir, { includeDrafts }));
