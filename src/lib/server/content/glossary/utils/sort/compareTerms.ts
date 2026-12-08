type Termed = { term: string };

export const compareTerms = (a: Termed, b: Termed): number =>
	a.term.localeCompare(b.term, undefined, { sensitivity: 'base' });
