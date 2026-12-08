import { CLIP_HIGHLIGHT_COUNT, MAIN_COOKBOOK, featuredPicks } from '$lib/home/featured';
import { findFeed } from '$lib/server/content/posts/queries';
import { findCookbook, listedCookbooks } from '$lib/server/content/tree/queries';
import { scoreTable } from '$lib/server/content/tree/size/scoreTable';
import { sortByScore } from '$lib/server/content/tree/size/sortByScore';
import type { ContentIndex, Cookbook } from '$lib/types/content';
import type { HomeBanner, HomeCookbook, HomeData } from '$lib/types/home';
import { clipsHref } from '$lib/utils/paths/clipsHrefs';
import { siteOrigin } from '$lib/config/site';
import { homeHead } from './utils/homeHead';
import { statLabels } from './utils/statLabels';
import { toClipHighlights } from './utils/toClipHighlights';
import { toFeaturedCards } from './utils/toFeaturedCards';
import { toHomeStats } from './utils/toHomeStats';

const DESCRIPTION =
	'Melee guides and clips written by the community. Browse cookbooks for every character, with guides, a glossary and a searchable library of clips.';

const toHomeCookbook = ({ slug, title, href, avatar }: Cookbook): HomeCookbook => ({
	slug,
	title,
	href,
	avatar
});

const toBanner = (cookbook: Cookbook): HomeBanner | undefined =>
	cookbook.banner ? { src: cookbook.banner, alt: `${cookbook.title} cookbook banner` } : undefined;

const requireMain = (index: ContentIndex): Cookbook => {
	const main = findCookbook(index, MAIN_COOKBOOK);
	if (!main) throw new Error(`Main home page cookbook "${MAIN_COOKBOOK}" does not exist`);
	return main;
};

export const buildHome = (index: ContentIndex): HomeData => {
	const main = requireMain(index);
	const listed = listedCookbooks(index);
	const banner = toBanner(main);
	console.info('Cookbook order by content score');
	console.table(scoreTable(listed));
	return {
		stats: statLabels(toHomeStats(listed)),
		banner,
		cookbooks: sortByScore(listed).map(toHomeCookbook),
		featured: toFeaturedCards(index, featuredPicks),
		clips: toClipHighlights(main.slug, findFeed(index, main.slug), CLIP_HIGHLIGHT_COUNT),
		clipsHref: clipsHref(main.slug),
		head: homeHead(siteOrigin, DESCRIPTION, banner?.src ?? main.avatar)
	};
};
