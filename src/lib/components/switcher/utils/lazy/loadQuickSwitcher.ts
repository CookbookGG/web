import { once } from '$lib/utils/functions/once';

export const loadQuickSwitcher = once(() => import('../../QuickSwitcher.svelte'));
