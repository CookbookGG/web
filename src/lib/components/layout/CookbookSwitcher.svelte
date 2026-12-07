<script lang="ts">
	import { page } from '$app/state';
	import { Disclosure, Link } from '$lib/ui';
	import type { CookbookSummary } from '$lib/types/content';
	import { isCurrentHref } from './utils/nav/isCurrentHref';

	const { current, cookbooks }: { current: CookbookSummary; cookbooks: CookbookSummary[] } =
		$props();
</script>

<Disclosure>
	{#snippet summary()}
		{current.title}
	{/snippet}
	{#each cookbooks as cookbook (cookbook.slug)}
		<Link href={cookbook.href} current={isCurrentHref(page.url.pathname, cookbook.href)}>
			{cookbook.title}
		</Link>
	{/each}
</Disclosure>
