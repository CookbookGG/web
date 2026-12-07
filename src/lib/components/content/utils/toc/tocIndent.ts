import type { Heading } from '$lib/types/content';

const indents: Record<Heading['depth'], string> = { 2: '', 3: 'pl-3', 4: 'pl-6' };

export const tocIndent = (depth: Heading['depth']): string => indents[depth];
