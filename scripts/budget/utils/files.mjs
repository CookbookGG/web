import { readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { limitConcurrency } from './concurrency.mjs';

const MAX_OPEN_FILES = 64;

export const listFiles = async (root) => {
	const entries = await readdir(root, { recursive: true, withFileTypes: true });
	return entries
		.filter((entry) => entry.isFile())
		.map((entry) => join(entry.parentPath, entry.name));
};

export const filesWithExtension = (paths, extension) =>
	paths.filter((path) => extname(path) === extension);

export const readBuffer = limitConcurrency(MAX_OPEN_FILES, (path) => readFile(path));

export const readText = async (path) => (await readBuffer(path)).toString('utf8');

export const readJson = async (path) => JSON.parse(await readText(path));
