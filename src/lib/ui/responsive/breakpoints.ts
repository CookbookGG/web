export const breakpoints = { desktop: '48rem', wide: '100rem' } as const;

export type Breakpoint = keyof typeof breakpoints;
