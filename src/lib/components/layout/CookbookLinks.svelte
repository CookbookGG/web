<script lang="ts">
	import { page } from '$app/state';
	import { Icon, Link } from '$lib/ui';
	import type { NavCookbook } from '$lib/types/content';
	import { glossaryHref } from '$lib/utils/paths/glossaryHrefs';
	import { resourcesHref } from '$lib/utils/paths/resourcesHrefs';
	import { isClipsCurrent } from './utils/nav/isClipsCurrent';
	import { isGlossaryCurrent } from './utils/nav/isGlossaryCurrent';
	import { isResourcesCurrent } from './utils/nav/isResourcesCurrent';

	const { nav }: { nav: NavCookbook } = $props();
</script>

{#if nav.postCount > 0 || nav.resourceCount > 0 || nav.glossaryCount > 0}
	<div
		data-sveltekit-preload-code="hover"
		class="mb-1 flex flex-col gap-1 border-b border-border pb-2"
	>
		{#if nav.postCount > 0}
			<Link
				href={nav.href}
				current={isClipsCurrent(page.url.pathname, nav.href)}
				class="flex items-center gap-1.5 px-2 py-1.5 text-sm"
			>
				<Icon name="clips" class="size-3.5" />
				<span class="truncate">Clips</span>
			</Link>
		{/if}
		{#if nav.glossaryCount > 0}
			<Link
				href={glossaryHref(nav.slug)}
				current={isGlossaryCurrent(page.url.pathname, nav.slug)}
				class="flex items-center gap-1.5 px-2 py-1.5 text-sm"
			>
				<Icon name="glossary" class="size-3.5" />
				<span class="truncate">Glossary</span>
			</Link>
		{/if}
		{#if nav.resourceCount > 0}
			<Link
				href={resourcesHref(nav.slug)}
				current={isResourcesCurrent(page.url.pathname, nav.slug)}
				class="flex items-center gap-1.5 px-2 py-1.5 text-sm"
			>
				<Icon name="resources" class="size-3.5" />
				<span class="truncate">Resources</span>
			</Link>
		{/if}
	</div>
{/if}
