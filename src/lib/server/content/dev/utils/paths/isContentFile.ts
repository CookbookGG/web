import { basename, extname } from 'node:path';
import { isWithinDir } from './isWithinDir';

const CONTENT_EXTENSIONS = new Set(['.md', '.yaml']);

export const isContentFile = (path: string, contentDir: string): boolean =>
	isWithinDir(path, contentDir) &&
	(CONTENT_EXTENSIONS.has(extname(path)) || basename(path) === 'redirects.yaml');
