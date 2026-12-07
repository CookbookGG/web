import { gzipSize, maxBy, sumBy, toKb } from './utils/sizes.mjs';
import { filesWithExtension, listFiles, readBuffer, readJson } from './utils/files.mjs';
import { evaluateBudget, formatReport } from './utils/report.mjs';

const STATIC_DIR = '.vercel/output/static';
const BUDGET_FILE = 'budget.json';

const collectAssets = async () => {
	const paths = await listFiles(STATIC_DIR);
	return {
		js: filesWithExtension(paths, '.js'),
		css: filesWithExtension(paths, '.css'),
		html: filesWithExtension(paths, '.html')
	};
};

const gzipKbOf = async (path) => toKb(gzipSize(await readBuffer(path)));

const measureAll = async ({ js, css, html }) => {
	const [jsSizes, cssSizes, htmlSizes] = await Promise.all(
		[js, css, html].map((paths) => Promise.all(paths.map(gzipKbOf)))
	);
	return {
		jsGzipKb: sumBy(jsSizes, (size) => size),
		cssGzipKb: sumBy(cssSizes, (size) => size),
		largestHtmlGzipKb: maxBy(htmlSizes, (size) => size)
	};
};

const printReport = (measurements, budget, violations) =>
	console.log(formatReport(measurements, budget, violations));

const exitWithStatus = (violations) => process.exit(violations.length === 0 ? 0 : 1);

const main = async () => {
	const budget = await readJson(BUDGET_FILE);
	const measurements = await measureAll(await collectAssets());
	const violations = evaluateBudget(measurements, budget);
	printReport(measurements, budget, violations);
	exitWithStatus(violations);
};

main();
