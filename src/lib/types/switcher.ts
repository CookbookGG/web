export type SwitcherCookbook = {
	slug: string;
	title: string;
	href: string;
	avatar?: string;
	banner?: string;
	description?: string;
};

export type SwitcherNode = { kind: 'folder' | 'page'; title: string; href: string };

export type SwitcherIndex = { cookbooks: SwitcherCookbook[]; nodes: SwitcherNode[] };

export type PagePreview = { excerpt?: string; image?: string; updated?: string };

export type FolderPreview = { description?: string };

export type PreviewShard = {
	pages: Record<string, PagePreview>;
	folders: Record<string, FolderPreview>;
};

export type PostMedia = { kind: 'image' | 'video'; url: string };

export type PostEntry = {
	id: string;
	date: string;
	author: string;
	tags: string[];
	text: string;
	media?: PostMedia;
};

export type PostsShard = { posts: PostEntry[] };
