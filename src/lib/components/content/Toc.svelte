<script lang="ts">
	import type { Heading } from '$lib/types/content';
	import { tocIndent } from './utils/toc/tocIndent';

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
		<ul class="flex flex-col gap-1 text-sm">
			{#each headings as heading (heading.id)}
				<li class={tocIndent(heading.depth)}>
					<a
						href="#{heading.id}"
						class="block truncate rounded-md px-2 py-1 text-fg-muted hover:text-fg aria-[current=location]:bg-surface-raised aria-[current=location]:text-fg"
					>
						{heading.text}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</details>
