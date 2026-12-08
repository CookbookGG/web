export type HomeCounts = { cookbooks: number; pages: number; clips: number };

export type HomeStat = { value: string; label: string };

export type HomeBanner = { src: string; alt: string };

export type HomeCookbook = { slug: string; title: string; href: string; avatar?: string };

export type FeaturedCard = { href: string; kicker: string; title: string; blurb: string };

export type ClipHighlight = {
	id: string;
	href: string;
	author: string;
	date: string;
	dateLabel: string;
	tags: string[];
	text: string;
	thumbnail?: string;
};

export type HomeData = {
	stats: HomeStat[];
	banner?: HomeBanner;
	cookbooks: HomeCookbook[];
	featured: FeaturedCard[];
	clips: ClipHighlight[];
	clipsHref: string;
	head: string;
};
