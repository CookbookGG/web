import type { GlossaryEntry, PreviewShard } from '$lib/types/switcher';
import type { SwitcherItem, SwitcherProvider } from './types';
import { loadGlossaryShard } from './utils/glossary/loadGlossaryShard';
import { toTermItems } from './utils/glossary/toTermItems';
import { loadPostsShard } from './utils/posts/loadPostsShard';
import { toPostItems } from './utils/posts/toPostItems';
import { loadPreviewShard } from './utils/preview/loadPreviewShard';

type Status = 'loading' | 'ready' | 'error';

const emptyShard: PreviewShard = { pages: {}, folders: {} };

export const createSwitcher = (provider: SwitcherProvider) => {
	let items = $state.raw<readonly SwitcherItem[]>([]);
	let status = $state<Status>('loading');
	let shards = $state.raw<Readonly<Record<string, PreviewShard>>>({});
	let posts = $state.raw<readonly SwitcherItem[]>([]);
	let postsRequested: readonly string[] = [];
	let postsLoaded = $state.raw<readonly string[]>([]);
	let terms = $state.raw<readonly SwitcherItem[]>([]);
	let glossaries = $state.raw<Readonly<Record<string, readonly GlossaryEntry[]>>>({});
	let glossaryRequested: readonly string[] = [];
	let started = false;
	let requested: readonly string[] = [];

	const start = (): void => {
		if (started) return;
		started = true;
		provider.load({}).then(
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

	const ensurePosts = (cookbook: string): void => {
		const owner = items.find((item) => item.kind === 'cookbook' && item.cookbook === cookbook);
		if (!owner || postsRequested.includes(cookbook)) return;
		postsRequested = [...postsRequested, cookbook];
		loadPostsShard(cookbook).then(
			(shard) => {
				posts = [
					...posts,
					...toPostItems(shard, { slug: cookbook, title: owner.title, avatar: owner.avatar })
				];
				postsLoaded = [...postsLoaded, cookbook];
			},
			() => (postsLoaded = [...postsLoaded, cookbook])
		);
	};

	const ensureGlossary = (cookbook: string): void => {
		const owner = items.find((item) => item.kind === 'glossary' && item.cookbook === cookbook);
		if (!owner || glossaryRequested.includes(cookbook)) return;
		glossaryRequested = [...glossaryRequested, cookbook];
		loadGlossaryShard(cookbook).then(
			(shard) => {
				glossaries = { ...glossaries, [cookbook]: shard.terms };
				terms = [
					...terms,
					...toTermItems(shard, { slug: cookbook, title: owner.trail[0], avatar: owner.avatar })
				];
			},
			() => undefined
		);
	};

	return {
		get terms() {
			return terms;
		},
		get glossaries() {
			return glossaries;
		},
		ensureGlossary,
		get postsLoaded() {
			return postsLoaded;
		},
		get posts() {
			return posts;
		},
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
		ensurePosts,
		ensureShard
	};
};
