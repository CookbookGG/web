import type { Root } from 'hast';
import { collectHeadings, findHeadingElements, headingSlugs } from '../utils/headings';

export const rehypeHeadingIds = () => (tree: Root, file: { data: Record<string, unknown> }) => {
	const elements = findHeadingElements(tree);
	const slugs = headingSlugs(elements);
	elements.forEach((element, index) => {
		element.properties = { ...element.properties, id: slugs[index] };
	});
	file.data.headings = collectHeadings(tree);
};
