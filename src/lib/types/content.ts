import type { Glossary } from './glossary';
import type { Resources } from './resources';
import type { Post } from './posts';
import type { CookbookMeta, FolderMeta, NodeRef, SectionMeta } from '@cookbookgg/content-tools';

export type { CookbookMeta, FolderMeta, NodeRef, SectionMeta };

export type SectionSummary = { slug: string; title: string; href: string };

export type Heading = { id: string; text: string; depth: 2 | 3 | 4 };

export type Crumb = { title: string; href: string; current: boolean };

export type Section = SectionSummary &
	NodeRef & {
		kind: 'page';
		description?: string;
		authors: string[];
		updated?: string;
		html: string;
		headings: Heading[];
	};

export type Folder = SectionSummary & {
	kind: 'folder';
	description?: string;
	children: Node[];
};

export type Node = Folder | Section;

export type Cookbook = {
	slug: string;
	title: string;
	href: string;
	description?: string;
	banner?: string;
	avatar?: string;
	hidden: boolean;
	items: Node[];
	postCount: number;
	glossaryCount: number;
	resourceCount: number;
};

export type NavPage = SectionSummary & { kind: 'page' };

export type NavFolder = SectionSummary & {
	kind: 'folder';
	description?: string;
	children: NavNode[];
};

export type NavNode = NavFolder | NavPage;

export type NavCookbook = Omit<Cookbook, 'items'> & { items: NavNode[] };

export type CookbookSummary = Pick<Cookbook, 'slug' | 'title' | 'href' | 'avatar'>;

export type Redirect = { from: string; to: string };

export type ContentIndex = {
	cookbooks: Cookbook[];
	redirects: Redirect[];
	feeds: Record<string, Post[]>;
	glossaries: Record<string, Glossary>;
	resources: Record<string, Resources>;
};
