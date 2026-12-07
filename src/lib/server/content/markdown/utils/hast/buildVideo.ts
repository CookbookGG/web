import type { Element } from 'hast';
import type { VideoRef } from '../media/types';
import { element } from './element';

export const buildVideo = ({ url, type }: VideoRef): Element =>
	element('video', {}, [element('source', type ? { src: url, type } : { src: url })]);
