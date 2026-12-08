import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import { POSTS_PER_PAGE } from '$lib/config/clips';
import { searchIndexHref } from '$lib/utils/paths/clipsHrefs';
import type { SearchablePost } from './types';
import { loadIndex } from './utils/index/loadIndex';
import { matchPosts } from './utils/match/matchPosts';
import { normalizeQuery } from './utils/query/normalizeQuery';
import { isEmptyQuery, parseQuery } from './utils/query/parseQuery';
import { toggleTag } from './utils/query/toggleTag';
import { statusText, type SearchStatus } from './utils/status/statusText';
import { countTags } from './utils/tags/countTags';
import { writeQueryParam } from './utils/url/queryParam';

export class ClipsSearch {
	value = $state('');
	committed = $state('');
	shown = $state(POSTS_PER_PAGE);
	generation = $state(0);
	status = $state<SearchStatus>('idle');
	index = $state.raw<SearchablePost[]>([]);

	terms = $derived.by(() => this.parsed.terms);
	parsed = $derived.by(() => parseQuery(this.committed));
	selectedTags = $derived.by(() => this.parsed.tags);
	active = $derived.by(
		() =>
			normalizeQuery(this.committed) !== normalizeQuery(this.baseQuery) &&
			!isEmptyQuery(this.parsed)
	);
	matches = $derived.by(() => (this.status === 'ready' ? matchPosts(this.index, this.parsed) : []));
	remainingTags = $derived.by(() => countTags(this.matches));
	message = $derived.by(() =>
		statusText(this.status, this.active, this.matches.length, normalizeQuery(this.committed))
	);

	constructor(
		readonly cookbook: string,
		readonly baseQuery = ''
	) {
		this.value = baseQuery;
		this.committed = baseQuery;
	}

	ensureIndex = async (): Promise<void> => {
		if (this.status === 'ready' || this.status === 'loading') return;
		this.status = 'loading';
		try {
			this.index = await loadIndex(searchIndexHref(this.cookbook));
			this.status = 'ready';
		} catch {
			this.status = 'error';
		}
	};

	commit = (query: string): void => {
		if (normalizeQuery(query) === normalizeQuery(this.committed)) return;
		this.committed = query;
		this.shown = POSTS_PER_PAGE;
		this.generation += 1;
		if (normalizeQuery(query) === '' && normalizeQuery(this.baseQuery) !== '') {
			void goto(resolve('/[cookbook]', { cookbook: this.cookbook }));
			return;
		}
		const isBase = normalizeQuery(query) === normalizeQuery(this.baseQuery);
		writeQueryParam(isBase ? '' : query);
		if (!isBase) void this.ensureIndex();
	};

	input = (value: string): void => {
		this.value = value;
		this.commit(value);
	};

	toggleTag = (tag: string): void => {
		this.value = toggleTag(this.committed, tag);
		this.commit(this.value);
	};

	clear = (): void => {
		this.value = '';
		this.commit('');
	};

	showMore = (): void => {
		this.shown += POSTS_PER_PAGE;
	};
}
