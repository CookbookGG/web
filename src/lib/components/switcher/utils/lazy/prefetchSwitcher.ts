import { loadSwitcherIndex } from '../index/loadSwitcherIndex';
import { loadQuickSwitcher } from './loadQuickSwitcher';

export const prefetchSwitcher = (): void => {
	void loadQuickSwitcher();
	loadSwitcherIndex().catch(() => undefined);
};
