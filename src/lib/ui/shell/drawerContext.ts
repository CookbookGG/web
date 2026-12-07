import { createContext } from 'svelte';
import type { DrawerController } from '../types';

export const [getDrawer, setDrawer] = createContext<DrawerController>();
