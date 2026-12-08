const VIDEO_TYPES: Record<string, string> = {
	mp4: 'video/mp4',
	webm: 'video/webm',
	mov: 'video/quicktime'
};

export const videoMimeType = (extension: string): string | undefined => VIDEO_TYPES[extension];
