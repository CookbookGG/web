import type { SwitcherCookbook } from '$lib/types/switcher';

export type SwitcherKind = 'cookbook' | 'folder' | 'page';

export type SwitcherItem = {
	key: string;
	kind: SwitcherKind;
	title: string;
	href: string;
	cookbook: string;
	trail: string[];
	avatar?: string;
	folded: { title: string; trail: string };
};

export type ProviderContext = { cookbook: string };

export type SwitcherProvider = {
	id: string;
	prefix?: string;
	load: (context: ProviderContext) => Promise<readonly SwitcherItem[]>;
};

export type SwitcherData = {
	cookbooks: readonly SwitcherCookbook[];
	items: readonly SwitcherItem[];
};
