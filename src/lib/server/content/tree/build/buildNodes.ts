import { nodeHref } from '@cookbookgg/content-tools';
import type { Folder, Node } from '$lib/types/content';
import { sortBy } from '../../utils/arrays/sortBy';
import { compareRanked, type Ranked } from './compareRanked';
import type { BuildContext, ListedEntry, ValidFolder } from './context';
import { isChildOf } from './isChildOf';
import { titleOf } from './titleOf';
import { toSection } from './toSection';

const entriesAt = (context: BuildContext, parent: readonly string[]): readonly ListedEntry[] =>
	parent.length === 0 ? context.entries : [];

const slugOf = ({ ref }: ValidFolder): string => ref.path[ref.path.length - 1];

const toFolder = (
	context: BuildContext,
	entries: readonly ListedEntry[],
	folder: ValidFolder
): Folder => ({
	kind: 'folder',
	slug: slugOf(folder),
	title: titleOf(entries, slugOf(folder), folder.meta.title),
	href: nodeHref(folder.ref),
	description: folder.meta.description,
	children: buildNodes(context, folder.ref.path)
});

const hasChildren = ({ node }: Ranked): boolean => node.kind === 'page' || node.children.length > 0;

const rankedFolders = (
	context: BuildContext,
	parent: readonly string[],
	entries: readonly ListedEntry[]
): Ranked[] =>
	context.folders
		.filter(({ ref }) => isChildOf(parent)(ref))
		.map((folder) => ({ node: toFolder(context, entries, folder), order: folder.meta.order }));

const rankedPages = (
	context: BuildContext,
	parent: readonly string[],
	entries: readonly ListedEntry[]
): Ranked[] =>
	context.pages
		.filter(({ ref }) => isChildOf(parent)(ref))
		.map((page) => ({ node: toSection(context, entries, page), order: page.meta.order }));

export const buildNodes = (context: BuildContext, parent: readonly string[]): Node[] => {
	const entries = entriesAt(context, parent);
	const listed = entries.map(({ slug }) => slug);
	return sortBy(
		[...rankedFolders(context, parent, entries), ...rankedPages(context, parent, entries)].filter(
			hasChildren
		),
		compareRanked(listed)
	).map(({ node }) => node);
};
