import type { SwitcherItem } from '../../types';
import { rankItems } from '../match/rankItems';
import { childrenOf } from '../scope/childrenOf';
import { isWithin } from '../scope/isWithin';
import { resolveRecent } from '../recent/resolveRecent';

const BROWSE_LIMIT = 50;

export type ResultsInput = {
	query: string;
	items: readonly SwitcherItem[];
	recent: readonly string[];
	cookbook: string;
	currentHref: string;
	scope: readonly SwitcherItem[];
};

export type Results = { heading: string; items: readonly SwitcherItem[] };

const browseResults = (input: ResultsInput, scopeItem: SwitcherItem | undefined): Results => ({
	heading: scopeItem?.title ?? 'Cookbooks',
	items: childrenOf(input.items, scopeItem).slice(0, BROWSE_LIMIT)
});

const emptyQueryResults = (input: ResultsInput): Results => {
	const scopeItem = input.scope[input.scope.length - 1];
	const recents = scopeItem
		? []
		: resolveRecent(input.recent, input.items, input.currentHref).filter((item) =>
				isWithin(item, scopeItem)
			);
	return recents.length > 0
		? { heading: 'Recent', items: recents }
		: browseResults(input, scopeItem);
};

export const listResults = (input: ResultsInput): Results =>
	input.query.trim() === ''
		? emptyQueryResults(input)
		: {
				heading: 'Results',
				items: rankItems(input.items, input.query, {
					cookbook: input.cookbook,
					recent: input.recent,
					scopeHref: input.scope[input.scope.length - 1]?.href
				})
			};
