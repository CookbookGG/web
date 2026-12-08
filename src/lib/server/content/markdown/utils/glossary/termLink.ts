import type { Element } from 'hast';
import { element } from '../hast/element';

export const termLink = (text: string, href: string): Element =>
	element('a', { className: ['gl'], href }, [{ type: 'text', value: text }]);
