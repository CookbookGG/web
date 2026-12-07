import type { Plugin } from 'vite';

type ContentConfig = { contentDir: string; includeDrafts: boolean };

const VIRTUAL_ID = 'virtual:content-config';
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

export const toConfigModule = ({ contentDir, includeDrafts }: ContentConfig): string =>
	[
		`export const contentDir = ${JSON.stringify(contentDir)};`,
		`export const includeDrafts = ${JSON.stringify(includeDrafts)};`
	].join('\n');

export const contentConfig = (config: ContentConfig): Plugin => ({
	name: 'content-config',
	configResolved: (resolved) => resolved.logger.info(`content: ${config.contentDir}`),
	resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : undefined),
	load: (id) => (id === RESOLVED_ID ? toConfigModule(config) : undefined)
});
