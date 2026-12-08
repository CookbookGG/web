const LIMITS = {
	jsGzipKb: 'total JS (gzip)',
	largestPageJsGzipKb: 'largest page JS (gzip)',
	cssGzipKb: 'total CSS (gzip)',
	largestHtmlGzipKb: 'largest HTML (gzip)',
	largestJsonGzipKb: 'largest JSON (gzip)'
};

export const evaluateBudget = (measurements, budget) =>
	Object.keys(LIMITS)
		.filter((key) => measurements[key] > budget[key])
		.map((key) => ({ key, actual: measurements[key], limit: budget[key] }));

const formatLine = (measurements, budget) => (key) =>
	`  ${LIMITS[key]}: ${measurements[key].toFixed(1)} KB / ${budget[key]} KB`;

const formatViolation = ({ key, actual, limit }) =>
	`  over budget: ${LIMITS[key]} ${actual.toFixed(1)} KB > ${limit} KB`;

export const formatReport = (measurements, budget, violations) =>
	[
		'Bundle budget',
		...Object.keys(LIMITS).map(formatLine(measurements, budget)),
		...violations.map(formatViolation)
	].join('\n');
