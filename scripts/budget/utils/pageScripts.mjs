import { join } from 'node:path';
import { readText } from './files.mjs';

const SCRIPT_PATTERN = /_app\/immutable\/[A-Za-z0-9_./-]+\.js/g;

export const scriptsOfHtml = (html) => [...new Set(html.match(SCRIPT_PATTERN) ?? [])];

export const readPageScripts = async (staticDir, htmlPath) =>
	scriptsOfHtml(await readText(htmlPath)).map((script) => join(staticDir, script));
