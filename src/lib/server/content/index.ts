import {
	parseRepo,
	readContentFiles,
	validateRepo,
	type ValidPost,
	type ValidRepo
} from '@cookbookgg/content-tools';
import { contentDir, includeDrafts } from 'virtual:content-config';
import type { ContentIndex, Cookbook } from '$lib/types/content';
import type { Post } from '$lib/types/posts';
import { once } from '$lib/utils/functions/once';
import { renderMarkdown, type RenderedMarkdown } from './markdown';
import { renderPost } from './markdown/renderPost';
import { buildCookbook } from './tree/buildCookbook';
import { buildIndex } from './tree/buildIndex';
import { buildTree } from './tree/build/buildTree';
import { buildAuthors } from './posts/buildAuthors';
import { buildFeeds, type FeedEntry } from './posts/buildFeeds';
import { buildPost } from './posts/buildPost';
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

const visiblePosts = (repo: ValidRepo, options: LoadOptions): ValidPost[] =>
	repo.posts.filter((post) => options.includeDrafts || !post.meta.draft);

const renderAllPosts = async (repo: ValidRepo, options: LoadOptions): Promise<FeedEntry[]> => {
	const authors = buildAuthors(repo.authors);
	const visible = visiblePosts(repo, options);
	const htmls = await Promise.all(visible.map((post) => renderPost(post.body)));
	return visible.map((post, i) => ({
		cookbook: post.cookbook,
		post: buildPost(post, htmls[i], authors)
	}));
};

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
			0
		)
	);

export const loadContentFrom = async (
	root: string,
	options: LoadOptions
): Promise<ContentIndex> => {
	const files = await readContentFiles(root);
	const parsed = parseRepo(files);
	const repo = assertValid(validateRepo(parsed));
	const [rendered, entries] = await Promise.all([
		renderAllMarkdown(repo, options),
		renderAllPosts(repo, options)
	]);
	const feeds = buildFeeds(entries);
	const cookbooks = buildCookbooks(repo, rendered, feeds, options);
	return buildIndex(cookbooks, repo.redirects, feeds, {});
};

export const loadContent = once(() => loadContentFrom(contentDir, { includeDrafts }));
