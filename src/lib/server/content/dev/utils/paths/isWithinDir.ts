import { relative, isAbsolute } from 'node:path';

export const isWithinDir = (path: string, dir: string): boolean => {
	const rel = relative(dir, path);
	return rel !== '' && !rel.startsWith('..') && !isAbsolute(rel);
};
