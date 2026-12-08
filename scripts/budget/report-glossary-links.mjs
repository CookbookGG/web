import { readFile } from 'node:fs/promises';
import { relative } from 'node:path';
import { filesWithExtension, listFiles, readJson } from './utils/files.mjs';
import { countLinks } from './utils/countLinks.mjs';
import { gzipSize, toKb } from './utils/sizes.mjs';

const STATIC_DIR = '.vercel/output/static';
const BUDGET_FILE = 'budget.json';
const TOP_COUNT = 10;
const WARN_MARGIN_KB = 1;
const EARLY_WARNING_KB = 2;

const measurePage = async (path) => {
	const buffer = await readFile(path);
	return {
		page: relative(STATIC_DIR, path),
		links: countLinks(buffer.toString('utf8')),
		gzipKb: toKb(gzipSize(buffer))
	};
};

const hasLinks = ({ links }) => links > 0;

const byLinksDescending = (a, b) => b.links - a.links;

const formatPage = ({ page, links, gzipKb }) =>
	`  ${page}: ${links} links, ${gzipKb.toFixed(1)} KB gzip`;

const printSection = (title, pages) =>
	console.log([title, ...(pages.length === 0 ? ['  none'] : pages.map(formatPage))].join('\n'));

const main = async () => {
	const budget = await readJson(BUDGET_FILE);
	const pages = (
		await Promise.all(filesWithExtension(await listFiles(STATIC_DIR), '.html').map(measurePage))
	).filter(hasLinks);
	const failLimit = budget.largestHtmlGzipKb - WARN_MARGIN_KB;
	const warnLimit = budget.largestHtmlGzipKb - EARLY_WARNING_KB;
	const failing = pages.filter(({ gzipKb }) => gzipKb > failLimit);
	console.log(`Glossary link density: ${pages.length} pages with links`);
	printSection(
		`Top ${TOP_COUNT} pages by link count`,
		[...pages].sort(byLinksDescending).slice(0, TOP_COUNT)
	);
	printSection(
		`Pages with links above ${warnLimit} KB gzip`,
		pages.filter(({ gzipKb }) => gzipKb > warnLimit)
	);
	process.exit(failing.length === 0 ? 0 : 1);
};

main();
