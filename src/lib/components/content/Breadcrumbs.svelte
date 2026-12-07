<script lang="ts">
	import { siteOrigin } from '$lib/config/site';
	import { Icon, Link } from '$lib/ui';
	import type { Crumb } from '$lib/types/content';
	import { breadcrumbJsonLd } from './utils/seo/breadcrumbJsonLd';

	const { crumbs }: { crumbs: Crumb[] } = $props();
</script>

<svelte:head>
	{@html breadcrumbJsonLd(siteOrigin, crumbs)}
</svelte:head>

<nav aria-label="Breadcrumb" class="text-sm">
	<ol class="flex flex-wrap items-center gap-x-1 gap-y-0.5">
		{#each crumbs as crumb (crumb.href)}
			<li class="flex min-w-0 items-center gap-1">
				{#if crumb.current}
					<span aria-current="page" class="max-w-[16rem] truncate text-fg">{crumb.title}</span>
				{:else}
					<Link href={crumb.href} class="block max-w-[12rem] truncate px-1 py-0.5">
						{crumb.title}
					</Link>
					<Icon name="chevron" class="size-3 text-fg-muted" />
				{/if}
			</li>
		{/each}
	</ol>
</nav>
