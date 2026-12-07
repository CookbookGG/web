import type { Element, Root } from 'hast';
import { toString } from 'hast-util-to-string';
import { visit } from 'unist-util-visit';
import type { Heading } from '$lib/types/content';
import { slugify } from '../../utils/strings/slugify';

const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
const LISTED_DEPTHS = new Set([2, 3, 4]);
const FALLBACK_SLUG = 'section';

const depthOf = (element: Element): number => Number(element.tagName.slice(1));

const firstFree = (slug: string, taken: ReadonlySet<string>, attempt = 0): string => {
	const candidate = attempt === 0 ? slug : `${slug}-${attempt}`;
	return taken.has(candidate) ? firstFree(slug, taken, attempt + 1) : candidate;
};

type DedupeState = { taken: ReadonlySet<string>; result: string[] };

const takeUnique = ({ taken, result }: DedupeState, slug: string): DedupeState => {
	const unique = firstFree(slug, taken);
	return { taken: new Set([...taken, unique]), result: [...result, unique] };
};

export const dedupeSlugs = (slugs: string[]): string[] =>
	slugs.reduce(takeUnique, { taken: new Set<string>(), result: [] }).result;

export const findHeadingElements = (tree: Root): Element[] => {
	const found: Element[] = [];
	visit(tree, 'element', (element) => {
		if (HEADING_TAGS.has(element.tagName)) found.push(element);
	});
	return found;
};

export const headingSlugs = (elements: Element[]): string[] =>
	dedupeSlugs(elements.map((element) => slugify(toString(element)) || FALLBACK_SLUG));

const toHeading = (element: Element): Heading => ({
	id: String(element.properties.id),
	text: toString(element),
	depth: depthOf(element) as Heading['depth']
});

export const collectHeadings = (tree: Root): Heading[] =>
	findHeadingElements(tree)
		.filter((element) => LISTED_DEPTHS.has(depthOf(element)) && element.properties.id)
		.map(toHeading);
