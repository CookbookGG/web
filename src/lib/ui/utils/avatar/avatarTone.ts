const TONES = [
	'bg-avatar-1',
	'bg-avatar-2',
	'bg-avatar-3',
	'bg-avatar-4',
	'bg-avatar-5',
	'bg-avatar-6',
	'bg-avatar-7',
	'bg-avatar-8'
] as const;

const hashText = (text: string): number =>
	[...text].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7);

export const avatarTone = (seed: string): (typeof TONES)[number] =>
	TONES[hashText(seed.trim().toLowerCase()) % TONES.length];
