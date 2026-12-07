import type { NodeRef } from '$lib/types/content';

export const isChildOf =
	(parent: readonly string[]) =>
	({ path }: NodeRef): boolean =>
		path.length === parent.length + 1 && parent.every((segment, index) => path[index] === segment);
