import { escapeRegExp } from './escapeRegExp';

export const formPattern = (form: string): string =>
	form.trim().split(/\s+/).map(escapeRegExp).join('\\s+');
