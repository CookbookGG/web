import { mp4Sources, mp4Video, type ShareVideo } from '$lib/server/head/utils/mp4Video';
import { plainText } from '$lib/server/head/utils/plainText';

const CLIP_PAGE_TEXT_MAX = 280;

const isMainlyOneClip = (html: string): boolean =>
	mp4Sources(html).length === 1 &&
	!html.includes('<img') &&
	plainText(html).length <= CLIP_PAGE_TEXT_MAX;

export const guideVideo = (html: string): ShareVideo | undefined =>
	isMainlyOneClip(html) ? mp4Video(html) : undefined;
