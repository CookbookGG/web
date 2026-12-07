<script lang="ts">
	import { Disclosure } from '$lib/ui';
	import type { Heading } from '$lib/types/content';
	import TocList from './TocList.svelte';
	import { nestHeadings } from './utils/toc/nestHeadings';

	const { headings, class: className }: { headings: Heading[]; class?: string } = $props();
</script>

<Disclosure
	expandAt="wide"
	chevron={false}
	summaryClass="px-3 py-2 text-sm font-medium"
	class={className}
>
	{#snippet summary()}
		On this page
	{/snippet}
	<nav
		aria-label="On this page"
		data-toc
		class="scroll-thin max-h-[60dvh] px-1 pb-2 wide:max-h-[calc(100dvh-var(--header-height)-6rem)]"
	>
		<TocList nodes={nestHeadings(headings)} />
	</nav>
</Disclosure>
