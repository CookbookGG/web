<script lang="ts">
	import { page } from '$app/state';
	import { Link } from '$lib/ui';
	import type { CookbookSummary } from '$lib/types/content';
	import { isWithinGuide } from './utils/nav/isWithinGuide';
	import { initialsFromTitle } from './utils/strings/initialsFromTitle';
	import RailLogo from './RailLogo.svelte';

	const { cookbooks }: { cookbooks: CookbookSummary[] } = $props();
</script>

<nav
	aria-label="Cookbooks"
	class="scroll-thin scroll-thin-centered flex h-full w-(--rail-width) shrink-0 flex-col items-center gap-2 border-r border-border bg-surface py-3"
>
	<RailLogo />
	{#each cookbooks as cookbook (cookbook.slug)}
		{@const current = isWithinGuide(page.url.pathname, cookbook.href)}
		<Link
			href={cookbook.href}
			label={cookbook.title}
			{current}
			class="flex size-9 shrink-0 items-center justify-center"
		>
			<span
				class={[
					'relative flex size-7 items-center justify-center text-xs font-semibold',
					!current && 'text-fg-muted'
				]}
			>
				{initialsFromTitle(cookbook.title)}
				{#if cookbook.avatar}
					<img
						src={cookbook.avatar}
						alt=""
						width="28"
						height="28"
						loading="lazy"
						decoding="async"
						class={['absolute inset-0 size-7 rounded-sm object-cover', !current && 'grayscale']}
					/>
				{/if}
			</span>
		</Link>
	{/each}
</nav>
