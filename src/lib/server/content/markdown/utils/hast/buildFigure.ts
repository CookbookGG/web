import type { Element } from 'hast';
import type { MediaRef } from '../media/types';
import { buildImage } from './buildImage';
import { buildVideo } from './buildVideo';
import { buildYouTubeFacade } from './buildYouTubeFacade';
import { element } from './element';

const buildMedia = (ref: MediaRef): Element => {
	switch (ref.kind) {
		case 'video':
			return buildVideo(ref);
		case 'image':
			return buildImage(ref);
		case 'youtube':
			return buildYouTubeFacade(ref);
	}
};

export const buildFigure = (refs: readonly MediaRef[]): Element =>
	element('figure', {}, refs.map(buildMedia));
