import type { Cookbook } from '$lib/types/content';

export type ShareImage = { url: string; wide: boolean };

export const cookbookImage = ({ banner, avatar }: Cookbook): ShareImage | undefined => {
	if (banner) return { url: banner, wide: true };
	return avatar ? { url: avatar, wide: false } : undefined;
};
