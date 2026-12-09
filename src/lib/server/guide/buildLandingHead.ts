import { siteOrigin } from '$lib/config/site';
import { linkedHead, socialHead } from '$lib/server/head/shareHead';
import { cookbookImage } from '$lib/server/head/utils/cookbookImage';
import type { Share } from '$lib/server/head/utils/shareTags';
import type { Cookbook } from '$lib/types/content';

const landingShare = (cookbook: Cookbook): Share => ({
	url: siteOrigin + cookbook.href,
	title: `${cookbook.title} cookbook`,
	description: cookbook.description || `Melee guides and clips for ${cookbook.title}`,
	type: 'website',
	image: cookbookImage(cookbook)
});

export const buildFeedLandingHead = (cookbook: Cookbook): string =>
	socialHead(landingShare(cookbook));

export const buildOutlineHead = (cookbook: Cookbook): string => linkedHead(landingShare(cookbook));
