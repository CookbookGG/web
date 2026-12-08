import type { Post } from '$lib/types/posts';

type PageJson = { posts: Post[] };

const assertOk = (response: Response): Response => {
	if (!response.ok) throw new Error(`Page request failed: ${response.status}`);
	return response;
};

export const fetchPageJson = async (href: string, signal: AbortSignal): Promise<Post[]> => {
	const response = assertOk(await fetch(href, { signal }));
	return ((await response.json()) as PageJson).posts;
};
