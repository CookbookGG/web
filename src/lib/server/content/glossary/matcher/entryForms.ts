import { surfaceForms, termSlug, type GlossaryEntry } from '@cookbookgg/content-tools';

export type EntryForms = {
	slug: string;
	forms: string[];
	caseSensitive: boolean;
};

export const isLinkable = (entry: GlossaryEntry): boolean => entry.link !== false;

export const toEntryForms = (entry: GlossaryEntry): EntryForms => ({
	slug: termSlug(entry),
	forms: surfaceForms(entry),
	caseSensitive: entry.caseSensitive === true
});
