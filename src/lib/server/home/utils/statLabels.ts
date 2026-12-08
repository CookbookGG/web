import type { HomeCounts, HomeStat } from '$lib/types/home';

const formatCount = (count: number): string => count.toLocaleString('en-US');

const plural = (count: number, singular: string, many: string): string =>
	count === 1 ? singular : many;

export const statLabels = ({ cookbooks, pages, clips }: HomeCounts): HomeStat[] => [
	{ value: formatCount(cookbooks), label: plural(cookbooks, 'cookbook', 'cookbooks') },
	{ value: formatCount(pages), label: plural(pages, 'guide page', 'guide pages') },
	{ value: formatCount(clips), label: plural(clips, 'clip', 'clips') }
];
