import type { CookbookMeta, SectionMeta, SectionRef } from '@cookbookgg/content-tools';

export type { CookbookMeta, SectionMeta, SectionRef };

export type SectionSummary = { slug: string; title: string; href: string };

export type Heading = { id: string; text: string; depth: 2 | 3 };

export type Section = SectionSummary &
	SectionRef & {
		description?: string;
		authors: string[];
		updated?: string;
		html: string;
		headings: Heading[];
	};

export type Guide = { slug: string; title: string; href: string; sections: Section[] };

export type Cookbook = {
	slug: string;
	title: string;
	href: string;
	description?: string;
	banner?: string;
	avatar?: string;
	hidden: boolean;
	guides: Guide[];
};

export type NavGuide = Omit<Guide, 'sections'> & { sections: SectionSummary[] };

export type NavCookbook = Omit<Cookbook, 'guides'> & { guides: NavGuide[] };

export type CookbookSummary = Pick<Cookbook, 'slug' | 'title' | 'href' | 'avatar'>;

export type Redirect = { from: string; to: string };

export type ContentIndex = { cookbooks: Cookbook[]; redirects: Redirect[] };
