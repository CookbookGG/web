import { foldText } from '$lib/utils/strings/foldText';
import type { SwitcherItem } from '../../types';
import { isDrillable } from './isDrillable';
import { scopeFor } from './scopeFor';

export type ScopedQuery = { query: string; scope: SwitcherItem[] };

type SyntaxInput = ScopedQuery & {
	items: readonly SwitcherItem[];
	rank: (query: string, scope: SwitcherItem[]) => readonly SwitcherItem[];
};

const atToken = /(^|\s)@(\S+)\s/;

const cookbookNamed = (items: readonly SwitcherItem[], prefix: string): SwitcherItem | undefined =>
	items.find(
		(item) =>
			item.kind === 'cookbook' &&
			(item.cookbook.startsWith(prefix) || item.folded.title.startsWith(prefix))
	);

const withAtScope = ({ query, items }: SyntaxInput): ScopedQuery | undefined => {
	const match = atToken.exec(query);
	const cookbook = match ? cookbookNamed(items, foldText(match[2])) : undefined;
	return match && cookbook
		? { query: query.replace(match[0], match[1]).trimStart(), scope: [cookbook] }
		: undefined;
};

const withSlashScope = ({ query, items, rank, scope }: SyntaxInput): ScopedQuery | undefined => {
	const base = query.slice(0, -1);
	const top = query.endsWith('/') && base.trim() !== '' ? rank(base, scope)[0] : undefined;
	return top && isDrillable(top) ? { query: '', scope: scopeFor(items, top) } : undefined;
};

export const applyQuerySyntax = (input: SyntaxInput): ScopedQuery =>
	withAtScope(input) ?? withSlashScope(input) ?? { query: input.query, scope: input.scope };
