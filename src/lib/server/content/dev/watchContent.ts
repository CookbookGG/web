import type { Plugin, ViteDevServer } from 'vite';
import { debounce } from '../../../utils/functions/debounce';
import { collectImporters } from './utils/modules/collectImporters';
import { isContentFile } from './utils/paths/isContentFile';

type WatchContentOptions = { contentDir: string; indexModule: string };

const RELOAD_DELAY_MS = 100;
const CONTENT_EVENTS = ['add', 'change', 'unlink'] as const;

const addContentDirToWatcher = (server: ViteDevServer, contentDir: string): void => {
	server.watcher.add(contentDir);
};

const invalidateContentModules = (server: ViteDevServer, indexModule: string): void => {
	const { moduleGraph } = server.environments.ssr;
	const entries = [...(moduleGraph.getModulesByFile(indexModule) ?? [])];
	entries
		.flatMap((entry) => collectImporters(entry))
		.forEach((mod) => moduleGraph.invalidateModule(mod));
};

const sendFullReload = (server: ViteDevServer): void => {
	server.environments.client.hot.send({ type: 'full-reload' });
};

const debouncedReload = (server: ViteDevServer, indexModule: string) =>
	debounce(() => {
		invalidateContentModules(server, indexModule);
		sendFullReload(server);
	}, RELOAD_DELAY_MS);

const subscribeToContentEvents = (
	server: ViteDevServer,
	contentDir: string,
	reload: () => void
): void => {
	const onContentEvent = (path: string) => {
		if (isContentFile(path, contentDir)) reload();
	};
	CONTENT_EVENTS.forEach((event) => server.watcher.on(event, onContentEvent));
};

export const watchContent = ({ contentDir, indexModule }: WatchContentOptions): Plugin => ({
	name: 'watch-content',
	apply: 'serve',
	configureServer(server) {
		addContentDirToWatcher(server, contentDir);
		subscribeToContentEvents(server, contentDir, debouncedReload(server, indexModule));
	}
});
