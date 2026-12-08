<script lang="ts">
	import { Link } from '$lib/ui';
	import type { HomeCookbook } from '$lib/types/home';

	const { cookbooks }: { cookbooks: HomeCookbook[] } = $props();
</script>

<section
	id="cookbooks"
	aria-labelledby="cookbooks-title"
	class="mx-auto w-full max-w-6xl scroll-mt-4 px-5 py-10"
>
	<h2 id="cookbooks-title" class="mb-6 text-3xl font-bold">Cookbooks</h2>
	<ul class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-4">
		{#each cookbooks as cookbook (cookbook.slug)}
			<li>
				<Link
					href={cookbook.href}
					variant="item"
					class="flex items-center gap-4 rounded-lg border border-border bg-surface-raised p-4"
				>
					{#if cookbook.avatar}
						<img
							src={cookbook.avatar}
							alt=""
							referrerpolicy="no-referrer"
							width="48"
							height="48"
							loading="lazy"
							decoding="async"
							class="size-12 shrink-0 rounded-full bg-surface object-cover"
						/>
					{/if}
					<span class="min-w-0 text-lg font-bold wrap-anywhere">{cookbook.title}</span>
				</Link>
			</li>
		{/each}
	</ul>
</section>
