import { findRanges, type Range } from './findRanges';
import { foldWithMap } from './foldWithMap';

const SKIPPED = 'figure, video, iframe, img, script, style';

const isUrlLink = (anchor: Element | null): boolean =>
	anchor !== null && /^https?:/i.test(anchor.textContent ?? '');

const isHighlightable = (node: Node): boolean => {
	const parent = node.parentElement;
	return parent !== null && !parent.closest(SKIPPED) && !isUrlLink(parent.closest('a'));
};

const textNodesOf = (root: Node): Text[] => {
	const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
	const collect = (nodes: Text[]): Text[] => {
		const next = walker.nextNode() as Text | null;
		return next ? collect([...nodes, next]) : nodes;
	};
	return collect([]);
};

const toOriginalRanges = (ranges: Range[], starts: number[], ends: number[]): Range[] =>
	ranges.map(({ start, end }) => ({ start: starts[start], end: ends[end - 1] }));

const mark = (text: string): HTMLElement => {
	const element = document.createElement('mark');
	element.textContent = text;
	return element;
};

const toFragment = (text: string, ranges: Range[]): DocumentFragment => {
	const fragment = document.createDocumentFragment();
	const tail = ranges.reduce((cursor, { start, end }) => {
		fragment.append(text.slice(cursor, start), mark(text.slice(start, end)));
		return end;
	}, 0);
	fragment.append(text.slice(tail));
	return fragment;
};

const highlightNode = (node: Text, terms: readonly string[]): void => {
	const { folded, starts, ends } = foldWithMap(node.data);
	const ranges = toOriginalRanges(findRanges(folded, terms), starts, ends);
	if (ranges.length > 0) node.replaceWith(toFragment(node.data, ranges));
};

export const highlightHtml = (html: string, terms: readonly string[]): string => {
	if (terms.length === 0) return html;
	const template = document.createElement('template');
	template.innerHTML = html;
	textNodesOf(template.content)
		.filter(isHighlightable)
		.forEach((node) => highlightNode(node, terms));
	return template.innerHTML;
};
