import { siteOrigin } from '$lib/config/site';
import type { Cookbook } from '$lib/types/content';
import type { Post } from '$lib/types/posts';
import { pageTitle } from '$lib/utils/strings/pageTitle';
import { postHref } from '$lib/utils/paths/postHrefs';
import { postDescription } from './utils/postDescription';
import { linkedHead } from '$lib/server/head/shareHead';
import { cookbookImage } from '$lib/server/head/utils/cookbookImage';
import { mp4Video } from '$lib/server/head/utils/mp4Video';

const shareTitle = ({ author, tags }: Post): string =>
	[author.name, tags.map((tag) => `#${tag}`).join(' ')].filter(Boolean).join(' · ');

export const buildPostPage = (cookbook: Cookbook, post: Post) => ({
	cookbook: cookbook.slug,
	post,
	title: pageTitle(`${cookbook.title} clip by ${post.author.name}`),
	head: linkedHead({
		url: siteOrigin + postHref(cookbook.slug, post.id),
		title: shareTitle(post),
		description: postDescription(post) || `${cookbook.title} clip by ${post.author.name}`,
		image: cookbookImage(cookbook),
		video: mp4Video(post.html)
	})
});
