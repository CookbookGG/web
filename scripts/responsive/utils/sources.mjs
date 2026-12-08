import { readFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';

const extensions = ['.svelte', '.ts', '.css'];

const listPaths = (dir) =>
	readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
		entry.isDirectory() ? listPaths(join(dir, entry.name)) : [join(dir, entry.name)]
	);

export const readSources = (root) =>
	listPaths(root)
		.filter((path) => extensions.includes(extname(path)))
		.sort()
		.map((path) => ({ path, text: readFileSync(path, 'utf8') }));
