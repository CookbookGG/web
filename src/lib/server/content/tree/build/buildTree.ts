import type { CookbookMeta, ValidRepo } from '@cookbookgg/content-tools';
import type { Node } from '$lib/types/content';
import type { RenderedMarkdown } from '../../markdown';
import { buildNodes } from './buildNodes';
import type { BuildContext } from './context';

const isVisible = (includeDrafts: boolean, draft: boolean | undefined): boolean =>
	includeDrafts || !draft;

const contextFor = (
	cookbook: string,
	meta: CookbookMeta,
	repo: ValidRepo,
	rendered: Record<string, RenderedMarkdown>,
	includeDrafts: boolean
): BuildContext => ({
	pages: repo.pages.filter(
		({ ref, meta: pageMeta }) => ref.cookbook === cookbook && isVisible(includeDrafts, pageMeta.draft)
	),
	folders: repo.folders.filter(({ ref }) => ref.cookbook === cookbook),
	rendered,
	entries: meta.guides ?? []
});

export const buildTree = (
	cookbook: string,
	meta: CookbookMeta,
	repo: ValidRepo,
	rendered: Record<string, RenderedMarkdown>,
	includeDrafts: boolean
): Node[] => buildNodes(contextFor(cookbook, meta, repo, rendered, includeDrafts), []);
