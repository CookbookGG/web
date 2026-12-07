import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const SCRIPT_PATTERN = /_app\/immutable\/[A-Za-z0-9_./-]+\.js/g;

export const scriptsOfHtml = (html) => [...new Set(html.match(SCRIPT_PATTERN) ?? [])];

export const readPageScripts = async (staticDir, htmlPath) =>
	scriptsOfHtml(await readFile(htmlPath, 'utf8')).map((script) => join(staticDir, script));
