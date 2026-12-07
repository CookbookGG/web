import type { IconName } from './types';

export const iconPaths: Record<IconName, string[]> = {
	folder: ['M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'],
	'folder-open': [
		'M3 18V7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1',
		'M3 18l2.5-7.5A2 2 0 0 1 7.4 9H21a1 1 0 0 1 1 1.3L19.7 17.5A2 2 0 0 1 17.8 19H5a2 2 0 0 1-2-1z'
	],
	chevron: ['m9 6 6 6-6 6'],
	file: ['M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z', 'M14 3v5h5'],
	menu: ['M4 6h16', 'M4 12h16', 'M4 18h16']
};
