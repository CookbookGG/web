import type { ContentIndex } from '$lib/types/content';
import type { Resources } from '$lib/types/resources';

type ResourcesParams = { cookbook: string };

export const findResources = (index: ContentIndex, cookbook: string): Resources | undefined =>
	index.resources[cookbook];

export const listResourcesParams = (index: ContentIndex): ResourcesParams[] =>
	Object.keys(index.resources).map((cookbook) => ({ cookbook }));
