import type { Emphasis, Image, Paragraph, Text } from 'mdast';

type MediaKind = 'image' | 'video';

const IMAGE_EXTENSION = /\.(gif|png|jpe?g|webp|avif|svg)(\?.*)?$/i;

const VIDEO_TYPES: Record<string, string> = {
	mp4: 'video/mp4',
	webm: 'video/webm',
	mov: 'video/quicktime'
};

const extensionOf = (url: string): string =>
	url.split('?')[0].split('.').pop()?.toLowerCase() ?? '';

export const mediaKindOf = (url: string): MediaKind => (IMAGE_EXTENSION.test(url) ? 'image' : 'video');

const toSourceNode = (url: string): Text => ({
	type: 'text',
	value: '',
	data: {
		hName: 'source',
		hProperties: { src: url, ...typeProps(url) }
	}
});

const typeProps = (url: string): { type?: string } => {
	const type = VIDEO_TYPES[extensionOf(url)];
	return type ? { type } : {};
};

const toImageNode = (url: string): Image => ({ type: 'image', url, alt: '' });

const toVideoNode = (url: string): Emphasis => ({
	type: 'emphasis',
	children: [toSourceNode(url)],
	data: { hName: 'video' }
});

const toMediaChild = (url: string): Image | Emphasis =>
	mediaKindOf(url) === 'image' ? toImageNode(url) : toVideoNode(url);

export const toMediaNode = (urls: string[]): Paragraph => ({
	type: 'paragraph',
	children: urls.map(toMediaChild),
	data: { hName: 'figure' }
});
