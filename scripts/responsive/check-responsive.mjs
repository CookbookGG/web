import { readFileSync } from 'node:fs';
import { findBreakpointDrift } from './utils/breakpoints.mjs';
import { report, findViolations } from './utils/report.mjs';
import { rules } from './utils/rules.mjs';
import { readSources } from './utils/sources.mjs';

const main = () => {
	const sources = readSources('src');
	const drift = findBreakpointDrift(
		readFileSync('src/lib/theme/breakpoints.css', 'utf8'),
		readFileSync('src/lib/ui/responsive/breakpoints.ts', 'utf8')
	);
	const violations = [...findViolations(sources, rules), ...drift];
	console.log(report(violations));
	process.exit(violations.length === 0 ? 0 : 1);
};

main();
