const cssValue = (css, name) =>
	css.match(new RegExp(`--breakpoint-${name}:\\s*([^;]+);`))?.[1].trim();

const tsValue = (ts, name) => ts.match(new RegExp(`${name}:\\s*'([^']+)'`))?.[1];

const names = ['desktop', 'wide'];

export const findBreakpointDrift = (css, ts) =>
	names
		.filter((name) => cssValue(css, name) !== tsValue(ts, name))
		.map((name) => ({
			id: 'R6',
			path: 'src/lib/ui/responsive/breakpoints.ts',
			line: 1,
			message: `breakpoint ${name} differs: css ${cssValue(css, name)} vs ts ${tsValue(ts, name)}`
		}));
