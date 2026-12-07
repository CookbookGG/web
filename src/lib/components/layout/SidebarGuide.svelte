<script lang="ts">
	import { page } from '$app/state';
	import { Disclosure, Link } from '$lib/ui';
	import type { NavGuide } from '$lib/types/content';
	import { isCurrentHref } from './utils/nav/isCurrentHref';
	import { isWithinGuide } from './utils/nav/isWithinGuide';

	const { guide }: { guide: NavGuide } = $props();
	const open = $derived(isWithinGuide(page.url.pathname, guide.href));
</script>

<Disclosure {open}>
	{#snippet summary()}
		{guide.title}
	{/snippet}
	<div class="ml-3 flex flex-col">
		{#each guide.sections as section (section.slug)}
			<Link href={section.href} current={isCurrentHref(page.url.pathname, section.href)}>
				{section.title}
			</Link>
		{/each}
	</div>
</Disclosure>
