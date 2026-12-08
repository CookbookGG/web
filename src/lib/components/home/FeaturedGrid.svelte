<script lang="ts">
	import { Link } from '$lib/ui';
	import type { FeaturedCard } from '$lib/types/home';

	const { cards }: { cards: FeaturedCard[] } = $props();
</script>

<section
	id="start"
	aria-labelledby="start-title"
	class="mx-auto w-full max-w-6xl scroll-mt-4 px-5 py-10"
>
	<h2 id="start-title" class="mb-6 text-3xl font-bold">Start here</h2>
	<p class="mb-6 text-fg-muted">Hand-picked pages to get going.</p>
	<ul class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-4">
		{#each cards as card (card.href)}
			<li class="flex">
				<Link
					href={card.href}
					variant="item"
					class="flex w-full flex-col gap-2 rounded-lg border border-border bg-surface-raised p-5"
				>
					<span class="text-sm font-semibold text-accent">{card.kicker}</span>
					<span class="text-lg leading-snug font-bold text-fg">{card.title}</span>
					<span class="text-sm">{card.blurb}</span>
				</Link>
			</li>
		{/each}
	</ul>
</section>
