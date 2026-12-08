import type { ContentIndex } from '$lib/types/content';
import type { Glossary } from '$lib/types/glossary';

type GlossaryParams = { cookbook: string };

export const findGlossary = (index: ContentIndex, cookbook: string): Glossary | undefined =>
	index.glossaries[cookbook];

export const listGlossaryParams = (index: ContentIndex): GlossaryParams[] =>
	Object.keys(index.glossaries).map((cookbook) => ({ cookbook }));
