<script lang="ts">
	import { Link } from '$lib/ui';
	import { contentRepoUrl } from '$lib/config/links';
	import type { HomeBanner, HomeStat } from '$lib/types/home';

	const { stats, banner }: { stats: HomeStat[]; banner?: HomeBanner } = $props();
</script>

<section
	aria-labelledby="hero-title"
	class="mx-auto grid w-full max-w-6xl grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] items-center gap-10 px-5 pt-10 pb-8 desktop:pt-14"
>
	<div class="flex min-w-0 flex-col gap-5">
		<p class="text-sm font-semibold tracking-wider text-accent uppercase">
			Super Smash Bros. Melee
		</p>
		<h1 id="hero-title" class="text-4xl leading-tight font-extrabold desktop:text-5xl">
			Melee guides and clips, written by the community.
		</h1>
		<p class="max-w-prose text-lg text-fg-muted">
			Matchup notes, tech and frame data, and a searchable library of clips. Free, open source and
			one pull request away from getting better.
		</p>
		<div class="flex flex-wrap gap-3 pt-2">
			<Link href="#cookbooks" variant="primary">Browse cookbooks</Link>
			<Link href={contentRepoUrl} variant="outline">Contribute a guide or clip</Link>
		</div>
		<ul class="flex flex-wrap gap-x-8 gap-y-3 pt-4 text-sm text-fg-muted" aria-label="Site totals">
			{#each stats as item (item.label)}
				<li>
					<strong class="text-xl text-fg">{item.value}</strong>
					{item.label}
				</li>
			{/each}
		</ul>
	</div>
	{#if banner}
		<img
			src={banner.src}
			alt={banner.alt}
			referrerpolicy="no-referrer"
			width="1280"
			height="720"
			loading="eager"
			fetchpriority="high"
			decoding="async"
			class="aspect-video w-full min-w-0 rounded-lg border border-border bg-surface-raised object-cover"
		/>
	{/if}
</section>
