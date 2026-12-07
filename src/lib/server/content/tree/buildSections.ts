import type { ValidRepo } from '@cookbookgg/content-tools';
import { titleFromSlug } from '@cookbookgg/content-tools';
import type { Section } from '$lib/types/content';
import type { RenderedMarkdown } from '../markdown';
import { sortBy } from '../utils/arrays/sortBy';
import { sectionHref } from '../utils/paths/hrefs';

type ValidSection = ValidRepo['sections'][number];

const orderOf = (section: ValidSection): number => section.meta.order ?? Number.POSITIVE_INFINITY;

const byOrder = (a: ValidSection, b: ValidSection): number => {
	const [orderA, orderB] = [orderOf(a), orderOf(b)];
	return orderA === orderB ? 0 : orderA < orderB ? -1 : 1;
};

const bySlug = (a: ValidSection, b: ValidSection): number =>
	a.ref.section.localeCompare(b.ref.section);

export const isVisible = (section: ValidSection, includeDrafts: boolean): boolean =>
	includeDrafts || !section.meta.draft;

const toSection =
	(rendered: Record<string, RenderedMarkdown>) =>
	(section: ValidSection): Section => ({
		...section.ref,
		slug: section.ref.section,
		title: section.meta.title ?? titleFromSlug(section.ref.section),
		href: sectionHref(section.ref),
		description: section.meta.description,
		authors: section.meta.authors ?? [],
		updated: section.meta.updated,
		html: rendered[section.path].html,
		headings: rendered[section.path].headings
	});

export const buildSections = (
	repo: ValidRepo,
	rendered: Record<string, RenderedMarkdown>,
	includeDrafts: boolean
): Section[] =>
	sortBy(
		repo.sections.filter((section) => isVisible(section, includeDrafts)),
		byOrder,
		bySlug
	).map(toSection(rendered));
