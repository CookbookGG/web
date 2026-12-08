import { htmlToText } from '$lib/components/search/utils/text/htmlToText';
import type { GlossaryEntry, GlossaryShard } from '$lib/types/switcher';
import { foldText } from '$lib/utils/strings/foldText';
import type { SwitcherItem } from '../../types';

type CookbookRef = { slug: string; title: string; avatar?: string };

const toItem =
	(cookbook: CookbookRef) =>
	(entry: GlossaryEntry): SwitcherItem => ({
		key: `term:${cookbook.slug}:${entry.slug}`,
		kind: 'term',
		title: entry.term,
		href: `/${cookbook.slug}/glossary#${entry.slug}`,
		cookbook: cookbook.slug,
		trail: [cookbook.title, 'Glossary'],
		avatar: cookbook.avatar,
		definition: htmlToText(entry.definitionHtml).replace(/\s+/g, ' ').trim(),
		folded: {
			title: foldText([entry.term, ...entry.aliases].join(' ')),
			trail: foldText(`${cookbook.title} glossary`)
		}
	});

export const toTermItems = (shard: GlossaryShard, cookbook: CookbookRef): SwitcherItem[] =>
	shard.terms.map(toItem(cookbook));
