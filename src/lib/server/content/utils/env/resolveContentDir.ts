import { join, resolve } from 'node:path';
import { expandHome } from './expandHome';

export const resolveContentDir = (
	env: { CONTENT_DIR?: string },
	cwd: string,
	home: string
): string => (env.CONTENT_DIR ? resolve(cwd, expandHome(env.CONTENT_DIR, home)) : join(cwd, '.content'));
