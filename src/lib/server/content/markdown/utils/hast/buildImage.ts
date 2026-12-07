import type { Element } from 'hast';
import type { ImageRef } from '../media/types';
import { element } from './element';

export const buildImage = ({ url, alt }: ImageRef): Element => element('img', { src: url, alt });
