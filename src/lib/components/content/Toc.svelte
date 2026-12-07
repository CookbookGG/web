<script lang="ts">
	import type { Heading } from '$lib/types/content';
	import TocList from './TocList.svelte';
	import { nestHeadings } from './utils/toc/nestHeadings';

	const { headings, class: className }: { headings: Heading[]; class?: string } = $props();
</script>

<details data-toc-box class={className}>
	<summary
		class="cursor-pointer list-none px-3 py-2 text-sm font-medium select-none [&::-webkit-details-marker]:hidden"
		>On this page</summary
	>
	<nav
		aria-label="On this page"
		data-toc
		class="scroll-thin max-h-[60vh] px-1 pb-2 min-[1600px]:max-h-[calc(100vh-10rem)]"
	>
		<TocList nodes={nestHeadings(headings)} />
	</nav>
</details>
