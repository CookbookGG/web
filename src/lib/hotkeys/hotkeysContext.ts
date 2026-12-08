import { createContext } from 'svelte';
import type { Hotkeys } from './types';

export const [getHotkeys, setHotkeys] = createContext<Hotkeys>();
