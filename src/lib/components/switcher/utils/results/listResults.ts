import type { SwitcherItem } from '../../types';
import { rankItems } from '../match/rankItems';
import { childrenOf } from '../scope/childrenOf';

const BROWSE_LIMIT = 50;

export type ResultsInput = {
	query: string;
	items: readonly SwitcherItem[];
	scope: readonly SwitcherItem[];
};

export type Results = {
	heading: string;
	items: readonly SwitcherItem[];
	guides: number;
	posts: number;
};

const GUIDE_LIMIT = 8;
const POST_LIMIT = 10;

const browseResults = (input: ResultsInput, scopeItem: SwitcherItem | undefined): Results => {
	const items = childrenOf(input.items, scopeItem).slice(0, BROWSE_LIMIT);
	return { heading: scopeItem?.title ?? 'Cookbooks', items, guides: items.length, posts: 0 };
};

const emptyQueryResults = (input: ResultsInput): Results =>
	browseResults(input, input.scope[input.scope.length - 1]);

const cookbooksOnly = (items: readonly SwitcherItem[]): SwitcherItem[] =>
	items.filter((item) => item.kind === 'cookbook');

const isPost = (item: SwitcherItem): boolean => item.kind === 'post';

const queryResults = (input: ResultsInput): Results => {
	const candidates = input.scope.length === 0 ? cookbooksOnly(input.items) : input.items;
	const context = {
		scopeHref: input.scope[input.scope.length - 1]?.href
	};
	const guides = rankItems(
		candidates.filter((item) => !isPost(item)),
		input.query,
		context
	).slice(0, GUIDE_LIMIT);
	const posts = rankItems(candidates.filter(isPost), input.query, context).slice(0, POST_LIMIT);
	return { heading: '', items: [...guides, ...posts], guides: guides.length, posts: posts.length };
};

export const listResults = (input: ResultsInput): Results =>
	input.query.trim() === '' ? emptyQueryResults(input) : queryResults(input);
