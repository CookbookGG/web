import { siteOrigin } from '$lib/config/site';
import { linkedHead } from '$lib/server/head/shareHead';
import { cookbookImage } from '$lib/server/head/utils/cookbookImage';
import type { Cookbook, Node } from '$lib/types/content';
import { guideDescription } from './utils/guideDescription';
import { guideImage } from './utils/guideImage';
import { guideVideo } from './utils/guideVideo';

export const buildGuideHead = (cookbook: Cookbook, node: Node): string => {
	const html = node.kind === 'page' ? node.html : '';
	return linkedHead({
		url: siteOrigin + node.href,
		title: `${node.title} · ${cookbook.title}`,
		description: guideDescription(node) || `${node.title} in the ${cookbook.title} cookbook`,
		image: guideImage(html) ?? cookbookImage(cookbook),
		video: guideVideo(html)
	});
};
