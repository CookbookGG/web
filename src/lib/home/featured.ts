export type FeaturedPick = { href: string; blurb: string };

export const MAIN_COOKBOOK = 'captain-falcon';

export const CLIP_HIGHLIGHT_COUNT = 3;

export const featuredPicks: readonly FeaturedPick[] = [
	{
		href: '/captain-falcon/glossary',
		blurb: 'Abbreviations and terms used across the guides. Hover a term to see its definition.'
	},
	{
		href: '/captain-falcon/basics/how-to-play-melee',
		blurb: 'A starting page on how to play Melee.'
	},
	{
		href: '/captain-falcon/faqs/edge-guarding-spacies',
		blurb: 'Edge guarding spacies, with video and clip examples.'
	},
	{
		href: '/captain-falcon/sheik/edgeguard-flowchart',
		blurb: 'An edge guarding flowchart for the Sheik matchup.'
	}
];
