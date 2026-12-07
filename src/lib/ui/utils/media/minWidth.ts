import { breakpoints, type Breakpoint } from '../../responsive/breakpoints';

export const minWidth = (breakpoint: Breakpoint): string => `(width >= ${breakpoints[breakpoint]})`;
