import { readFile, writeFile } from 'node:fs/promises';
import { collapseTrailingSlash } from './utils/collapseTrailingSlash.mjs';

const CONFIG_FILE = '.vercel/output/config.json';
const MAX_ROUTES = 2048;

const main = async () => {
	const config = JSON.parse(await readFile(CONFIG_FILE, 'utf8'));
	const routes = collapseTrailingSlash(config.routes);
	await writeFile(CONFIG_FILE, JSON.stringify({ ...config, routes }, null, '\t'));
	console.log(`Vercel routes: ${config.routes.length} -> ${routes.length} / ${MAX_ROUTES}`);
	process.exit(routes.length <= MAX_ROUTES ? 0 : 1);
};

main();
