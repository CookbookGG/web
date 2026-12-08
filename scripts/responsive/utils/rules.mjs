const outsideUi = (path) => !path.startsWith('src/lib/ui/');
const outsideVendor = (path) => !path.startsWith('src/lib/ui/_vendor/');
const outsideBreakpoints = (path) => !path.endsWith('src/lib/theme/breakpoints.css');

export const rules = [
	{
		id: 'R1',
		message: 'raw tailwind breakpoint class',
		pattern: /(?<![\w-])(max-)?(sm|md|lg|xl|2xl):(?=\S)/g,
		appliesTo: outsideVendor
	},
	{
		id: 'R2',
		message: 'arbitrary breakpoint class',
		pattern: /(min|max)-\[[^\]]+\]:/g,
		appliesTo: () => true
	},
	{
		id: 'R3',
		message: 'width media query outside theme/breakpoints.css',
		pattern: /@media[^{]*width/g,
		appliesTo: outsideBreakpoints
	},
	{
		id: 'R4',
		message: 'structural responsive class outside src/lib/ui',
		pattern:
			/(?<![\w-])(mobile|desktop|wide|max-\w+):(hidden|block|flex|grid|inline|fixed|sticky|absolute|relative)\b/g,
		appliesTo: outsideUi
	},
	{
		id: 'R5',
		message: 'media or popover logic outside src/lib/ui',
		pattern: /matchMedia|MediaQuery|popover/g,
		appliesTo: outsideUi
	}
];
