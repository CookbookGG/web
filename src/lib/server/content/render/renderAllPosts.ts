import type { ValidPost, ValidRepo } from '@cookbookgg/content-tools';
import { renderPost } from '../markdown/renderPost';
import { buildAuthors } from '../posts/buildAuthors';
import type { FeedEntry } from '../posts/buildFeeds';
import { buildPost } from '../posts/buildPost';
import { matcherFor } from './matcherFor';
import type { LoadOptions, Matchers } from './types';

const visiblePosts = (repo: ValidRepo, options: LoadOptions): ValidPost[] =>
	repo.posts.filter((post) => options.includeDrafts || !post.meta.draft);

export const renderAllPosts = async (
	repo: ValidRepo,
	matchers: Matchers,
	options: LoadOptions
): Promise<FeedEntry[]> => {
	const authors = buildAuthors(repo.authors);
	const visible = visiblePosts(repo, options);
	const htmls = await Promise.all(
		visible.map((post) =>
			renderPost(post.body, matcherFor(matchers, post.cookbook, post.meta.glossaryLinks))
		)
	);
	return visible.map((post, i) => ({
		cookbook: post.cookbook,
		post: buildPost(post, htmls[i], authors)
	}));
};
