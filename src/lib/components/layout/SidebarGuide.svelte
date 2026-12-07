<script lang="ts">
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import { Disclosure, Icon, Link } from '$lib/ui';
	import type { NavGuide } from '$lib/types/content';
	import { isCurrentHref } from './utils/nav/isCurrentHref';
	import { isWithinGuide } from './utils/nav/isWithinGuide';

	const { guide, first = false }: { guide: NavGuide; first?: boolean } = $props();
	const within = $derived(isWithinGuide(page.url.pathname, guide.href));
	let open = $state(untrack(() => first || within));

	$effect(() => {
		if (within) open = true;
	});
</script>

<Disclosure bind:open>
	{#snippet summary()}
		<Icon name="folder" class="group-open:hidden" />
		<Icon name="folder-open" class="hidden group-open:block" />
		<span class="truncate">{guide.title}</span>
	{/snippet}
	<div class="my-1 ml-3 flex flex-col gap-0.5 border-l border-border pl-1.5">
		{#each guide.sections as section (section.slug)}
			<Link
				href={section.href}
				current={isCurrentHref(page.url.pathname, section.href)}
				class="flex items-center gap-1.5 px-2 py-1.5 text-sm"
			>
				<Icon name="file" class="size-3.5" />
				<span class="truncate">{section.title}</span>
			</Link>
		{/each}
	</div>
</Disclosure>
