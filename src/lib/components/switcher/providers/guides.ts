import type { SwitcherProvider } from '../types';
import { loadSwitcherIndex } from '../utils/index/loadSwitcherIndex';
import { toSwitcherItems } from '../utils/index/toSwitcherItems';

export const guidesProvider: SwitcherProvider = {
	id: 'guides',
	load: async () => toSwitcherItems(await loadSwitcherIndex())
};
