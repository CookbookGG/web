const TRUTHY = new Set(['1', 'true']);

export const resolveIncludeDrafts = (env: { CONTENT_DRAFTS?: string }): boolean =>
	TRUTHY.has(env.CONTENT_DRAFTS ?? 'true');
