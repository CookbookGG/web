import { createContext } from 'svelte';
import type { Snippet } from 'svelte';

export const [getToolbar, setToolbar] = createContext<() => Snippet | undefined>();
