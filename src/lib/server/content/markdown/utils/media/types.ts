export type VideoRef = { kind: 'video'; url: string; type?: string };

export type ImageRef = { kind: 'image'; url: string; alt: string };

export type YouTubeRef = {
	kind: 'youtube';
	url: string;
	id: string;
	start?: number;
	list?: string;
};

export type MediaRef = VideoRef | ImageRef | YouTubeRef;
