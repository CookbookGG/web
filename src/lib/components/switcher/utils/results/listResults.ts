import type { SwitcherItem } from '../../types';
import { rankItems } from '../match/rankItems';
import { resolveRecent } from '../recent/resolveRecent';
import { suggestionsFor } from './suggestionsFor';

export type ResultsInput = {
	query: string;
	items: readonly SwitcherItem[];
	recent: readonly string[];
	cookbook: string;
	currentHref: string;
};

export type Results = { heading: string; items: readonly SwitcherItem[] };

const emptyQueryResults = ({ items, recent, cookbook, currentHref }: ResultsInput): Results => {
	const recents = resolveRecent(recent, items, currentHref);
	return recents.length > 0
		? { heading: 'Recent', items: recents }
		: { heading: 'Suggestions', items: suggestionsFor(items, cookbook) };
};

export const listResults = (input: ResultsInput): Results =>
	input.query.trim() === ''
		? emptyQueryResults(input)
		: {
				heading: 'Results',
				items: rankItems(input.items, input.query, {
					cookbook: input.cookbook,
					recent: input.recent
				})
			};
