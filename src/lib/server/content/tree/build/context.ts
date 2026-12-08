import type { CookbookMeta, ValidRepo } from '@cookbookgg/content-tools';
import type { RenderedMarkdown } from '../../markdown';

export type ListedEntry = NonNullable<CookbookMeta['guides']>[number];

export type ValidPage = ValidRepo['pages'][number];

export type ValidFolder = ValidRepo['folders'][number];

export type BuildContext = {
	pages: ValidPage[];
	folders: ValidFolder[];
	rendered: Record<string, RenderedMarkdown>;
	entries: readonly ListedEntry[];
};
