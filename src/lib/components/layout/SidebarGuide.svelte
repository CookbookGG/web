<script lang="ts">
	import { page } from '$app/state';
	import { Disclosure, Icon, Link } from '$lib/ui';
	import type { NavGuide } from '$lib/types/content';
	import { isCurrentHref } from './utils/nav/isCurrentHref';
	import { isWithinGuide } from './utils/nav/isWithinGuide';

	const { guide }: { guide: NavGuide } = $props();
	const open = $derived(isWithinGuide(page.url.pathname, guide.href));
</script>

<Disclosure {open}>
	{#snippet summary()}
		<Icon name="folder" class="group-open:hidden" />
		<Icon name="folder-open" class="hidden group-open:block" />
		<span class="truncate">{guide.title}</span>
	{/snippet}
	<div class="my-1 ml-5 flex flex-col gap-0.5 border-l border-border pl-2">
		{#each guide.sections as section (section.slug)}
			<Link
				href={section.href}
				current={isCurrentHref(page.url.pathname, section.href)}
				class="flex items-center gap-2 px-3 py-1.5 text-sm"
			>
				<Icon name="file" class="size-3.5" />
				<span class="truncate">{section.title}</span>
			</Link>
		{/each}
	</div>
</Disclosure>
