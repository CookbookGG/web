import { flattenFolders } from '$lib/server/content/tree/nodes/flattenFolders';
import { flattenPages } from '$lib/server/content/tree/nodes/flattenPages';
import type { Cookbook, Folder, Section } from '$lib/types/content';
import type { FolderPreview, PagePreview, PreviewShard } from '$lib/types/switcher';
import { firstImageSrc } from './utils/html/firstImageSrc';
import { firstParagraphText } from './utils/html/firstParagraphText';
import { truncateWords } from './utils/text/truncateWords';

const EXCERPT_MAX = 220;

const excerptOf = ({ description, html }: Section): string | undefined => {
	const text = description ?? firstParagraphText(html);
	return text === undefined ? undefined : truncateWords(text, EXCERPT_MAX);
};

const toPagePreview = (section: Section): PagePreview => ({
	excerpt: excerptOf(section),
	image: firstImageSrc(section.html),
	updated: section.updated
});

const toFolderPreview = ({ description }: Folder): FolderPreview => ({ description });

const hasContent = (preview: object): boolean =>
	Object.values(preview).some((value) => value !== undefined);

const entriesWithContent = <T extends { href: string }, P extends object>(
	items: readonly T[],
	toPreview: (item: T) => P
): [string, P][] =>
	items
		.map((item): [string, P] => [item.href, toPreview(item)])
		.filter(([, preview]) => hasContent(preview));

export const toPreviewShard = (cookbook: Cookbook): PreviewShard => ({
	pages: Object.fromEntries(entriesWithContent(flattenPages(cookbook.items), toPagePreview)),
	folders: Object.fromEntries(entriesWithContent(flattenFolders(cookbook.items), toFolderPreview))
});
