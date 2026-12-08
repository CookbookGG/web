<script lang="ts">
	import { Link } from '$lib/ui';
	import type { NavNode } from '$lib/types/content';
	import Self from './NodeOutline.svelte';

	const { nodes, depth = 0 }: { nodes: NavNode[]; depth?: number } = $props();
	const heading = $derived(depth === 0 ? 'h2' : 'h3');
</script>

{#each nodes as node (node.href)}
	{#if node.kind === 'folder'}
		<section class="flex flex-col gap-1">
			<svelte:element
				this={heading}
				class={depth === 0 ? 'text-xl font-semibold' : 'font-semibold'}
			>
				<Link href={node.href} class="inline-block px-0 py-0">{node.title}</Link>
			</svelte:element>
			<Self nodes={node.children} depth={depth + 1} />
		</section>
	{:else}
		<Link href={node.href}>{node.title}</Link>
	{/if}
{/each}
