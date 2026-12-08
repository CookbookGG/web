import type { SwitcherItem } from '../../types';

type Counted = { kept: SwitcherItem[]; posts: number };

const keepWithinCap =
	(max: number) =>
	({ kept, posts }: Counted, item: SwitcherItem): Counted =>
		item.kind !== 'post'
			? { kept: [...kept, item], posts }
			: posts < max
				? { kept: [...kept, item], posts: posts + 1 }
				: { kept, posts };

export const capPosts = (items: readonly SwitcherItem[], max: number): SwitcherItem[] =>
	items.reduce<Counted>(keepWithinCap(max), { kept: [], posts: 0 }).kept;
