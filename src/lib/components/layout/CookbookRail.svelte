<script lang="ts">
	import { page } from '$app/state';
	import { Link } from '$lib/ui';
	import type { CookbookSummary } from '$lib/types/content';
	import { isWithinGuide } from './utils/nav/isWithinGuide';
	import { initialsFromTitle } from './utils/strings/initialsFromTitle';

	const { cookbooks }: { cookbooks: CookbookSummary[] } = $props();
</script>

<nav
	aria-label="Cookbooks"
	class="scroll-thin flex h-full w-(--rail-width) shrink-0 flex-col items-center gap-2 border-r border-border bg-surface py-3"
>
	{#each cookbooks as cookbook (cookbook.slug)}
		<Link
			href={cookbook.href}
			label={cookbook.title}
			current={isWithinGuide(page.url.pathname, cookbook.href)}
			class="flex size-12 items-center justify-center text-xs font-semibold"
		>
			{#if cookbook.avatar}
				<img
					src={cookbook.avatar}
					alt=""
					width="40"
					height="40"
					loading="lazy"
					decoding="async"
					class="size-10 rounded-md object-cover"
				/>
			{:else}
				{initialsFromTitle(cookbook.title)}
			{/if}
		</Link>
	{/each}
</nav>
