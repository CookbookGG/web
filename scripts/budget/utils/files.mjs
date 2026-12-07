import { readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

export const listFiles = async (root) => {
	const entries = await readdir(root, { recursive: true, withFileTypes: true });
	return entries
		.filter((entry) => entry.isFile())
		.map((entry) => join(entry.parentPath, entry.name));
};

export const filesWithExtension = (paths, extension) =>
	paths.filter((path) => extname(path) === extension);

export const readBuffer = (path) => readFile(path);

export const readJson = async (path) => JSON.parse(await readFile(path, 'utf8'));
