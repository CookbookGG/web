import type { ValidRepo } from '@cookbookgg/content-tools';
import type { Cookbook } from '$lib/types/content';
import type { Glossary } from '$lib/types/glossary';
import { buildGlossary } from './buildGlossary';

const itemsOf = (cookbooks: readonly Cookbook[], slug: string): Cookbook['items'] =>
	cookbooks.find((cookbook) => cookbook.slug === slug)?.items ?? [];

export const buildGlossaries = async (
	repo: ValidRepo,
	cookbooks: readonly Cookbook[]
): Promise<Record<string, Glossary>> =>
	Object.fromEntries(
		await Promise.all(
			repo.glossaries.map(
				async (glossary): Promise<[string, Glossary]> => [
					glossary.cookbook,
					await buildGlossary(glossary, itemsOf(cookbooks, glossary.cookbook))
				]
			)
		)
	);
