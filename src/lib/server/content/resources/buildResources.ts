import type { ResourceEntry, ValidRepo } from '@cookbookgg/content-tools';
import type { Resource, Resources } from '$lib/types/resources';
import { hostOf } from './hostOf';

const toResource = ({ title, url, description }: ResourceEntry): Resource => ({
	title,
	url,
	host: hostOf(url),
	description
});

export const buildResources = (repo: ValidRepo): Record<string, Resources> =>
	Object.fromEntries(
		repo.resources.map(({ cookbook, meta }) => [
			cookbook,
			{ cookbook, items: meta.resources.map(toResource) }
		])
	);
