const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });

export const formatPostDate = (iso: string): string => formatter.format(new Date(iso));
