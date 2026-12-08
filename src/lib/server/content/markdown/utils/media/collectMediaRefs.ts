import type { Element } from 'hast';
import { isIgnorableChild } from '../hast/isIgnorableChild';
import { mediaRefOfChild } from './mediaRefOfChild';
import type { MediaRef } from './types';

const isRef = (ref: MediaRef | null): ref is MediaRef => ref !== null;

export const collectMediaRefs = (paragraph: Element): MediaRef[] | null => {
	const refs = paragraph.children.filter((child) => !isIgnorableChild(child)).map(mediaRefOfChild);
	return refs.length > 0 && refs.every(isRef) ? refs : null;
};
