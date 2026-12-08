const lineOf = (text, index) => text.slice(0, index).split('\n').length;

export const findViolations = (sources, rules) =>
	rules.flatMap((rule) =>
		sources
			.filter(({ path }) => rule.appliesTo(path))
			.flatMap(({ path, text }) =>
				[...text.matchAll(rule.pattern)].map((match) => ({
					id: rule.id,
					path,
					line: lineOf(text, match.index),
					message: `${rule.message}: ${match[0]}`
				}))
			)
	);

const format = ({ id, path, line, message }) => `${id} ${path}:${line} ${message}`;

export const report = (violations) =>
	violations.length === 0
		? 'responsive check passed'
		: [...violations.map(format), `${violations.length} responsive violation(s)`].join('\n');
