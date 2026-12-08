import type { GlossaryEntry, PostMedia, PreviewShard } from '$lib/types/switcher';

export type SwitcherKind = 'cookbook' | 'folder' | 'page' | 'post' | 'glossary' | 'term';

export type PostMeta = {
	author: string;
	date: string;
	tags: string[];
	text: string;
	media?: PostMedia;
};

export type SwitcherItem = {
	key: string;
	kind: SwitcherKind;
	title: string;
	href: string;
	cookbook: string;
	trail: string[];
	avatar?: string;
	banner?: string;
	description?: string;
	post?: PostMeta;
	definition?: string;
	folded: { title: string; trail: string };
};

export type ProviderContext = Record<string, never>;

export type SwitcherProvider = {
	id: string;
	prefix?: string;
	load: (context: ProviderContext) => Promise<readonly SwitcherItem[]>;
};

export type SwitcherData = {
	items: readonly SwitcherItem[];
	query: string;
	shard?: PreviewShard;
	glossary?: readonly GlossaryEntry[];
};
