import { termSlug, type GlossaryEntry, type ValidGlossary } from '@cookbookgg/content-tools';
import type { Node } from '$lib/types/content';
import type { Glossary, GlossaryTerm } from '$lib/types/glossary';
import {
	renderDefinition,
	renderGlossaryMarkdown,
	renderTooltip
} from '../markdown/renderGlossaryMarkdown';
import { sortBy } from '../utils/arrays/sortBy';
import { compareTerms } from './utils/sort/compareTerms';
import { resolveSeeAlso } from './utils/links/resolveSeeAlso';

const renderOptional = async (md: string | undefined): Promise<string | undefined> =>
	md === undefined ? undefined : renderGlossaryMarkdown(md);

const buildTerm =
	(items: readonly Node[]) =>
	async (entry: GlossaryEntry): Promise<GlossaryTerm> => {
		const [definitionHtml, tooltipHtml, bodyHtml] = await Promise.all([
			renderDefinition(entry.definition),
			renderTooltip(entry.definition),
			renderOptional(entry.body)
		]);
		return {
			slug: termSlug(entry),
			term: entry.term,
			aliases: entry.aliases ?? [],
			definitionHtml,
			tooltipHtml,
			bodyHtml,
			see: resolveSeeAlso(items, entry.see ?? [])
		};
	};

export const buildGlossary = async (
	{ cookbook, meta }: ValidGlossary,
	items: readonly Node[]
): Promise<Glossary> => ({
	cookbook,
	introHtml: await renderOptional(meta.intro),
	terms: sortBy(await Promise.all(meta.terms.map(buildTerm(items))), compareTerms)
});
