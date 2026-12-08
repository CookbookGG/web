import type { PreviewShard } from '$lib/types/switcher';
import type { SwitcherItem, SwitcherProvider } from './types';
import { loadPreviewShard } from './utils/preview/loadPreviewShard';

type Status = 'loading' | 'ready' | 'error';

const emptyShard: PreviewShard = { pages: {}, folders: {} };

export const createSwitcher = (provider: SwitcherProvider) => {
	let items = $state.raw<readonly SwitcherItem[]>([]);
	let status = $state<Status>('loading');
	let shards = $state.raw<Readonly<Record<string, PreviewShard>>>({});
	let started = false;
	let requested: readonly string[] = [];

	const start = (cookbook: string): void => {
		if (started) return;
		started = true;
		provider.load({ cookbook }).then(
			(loaded) => {
				items = loaded;
				status = 'ready';
			},
			() => {
				started = false;
				status = 'error';
			}
		);
	};

	const ensureShard = (cookbook: string): void => {
		if (requested.includes(cookbook)) return;
		requested = [...requested, cookbook];
		loadPreviewShard(cookbook).then(
			(shard) => (shards = { ...shards, [cookbook]: shard }),
			() => (shards = { ...shards, [cookbook]: emptyShard })
		);
	};

	return {
		get items() {
			return items;
		},
		get status() {
			return status;
		},
		get shards() {
			return shards;
		},
		start,
		ensureShard
	};
};
