<script lang="ts">
	import { Icon, Link } from '$lib/ui';
	import type { ClipHighlight } from '$lib/types/home';

	const { clips, clipsHref }: { clips: ClipHighlight[]; clipsHref: string } = $props();
</script>

{#if clips.length > 0}
	<section
		id="clips"
		aria-labelledby="clips-title"
		class="mx-auto w-full max-w-6xl scroll-mt-4 px-5 py-10"
	>
		<div class="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
			<h2 id="clips-title" class="text-3xl font-bold">From the clips feed</h2>
			<Link href={clipsHref} variant="text" class="px-0 py-0 text-accent">Browse all clips</Link>
		</div>
		<ul class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-4">
			{#each clips as clip (clip.id)}
				<li class="flex">
					<article
						class="flex w-full min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-surface-raised"
					>
						{#if clip.thumbnail}
							<img
								src={clip.thumbnail}
								alt=""
								referrerpolicy="no-referrer"
								width="640"
								height="360"
								loading="lazy"
								decoding="async"
								class="aspect-video w-full bg-surface object-cover"
							/>
						{:else}
							<div
								class="flex aspect-video w-full items-center justify-center bg-surface text-fg-muted"
								aria-hidden="true"
							>
								<Icon name="clips" class="size-8" />
							</div>
						{/if}
						<div class="flex flex-1 flex-col gap-2 p-4">
							<p class="leading-snug font-semibold wrap-anywhere">
								<Link href={clip.href} variant="text" class="px-0 py-0 text-fg">
									{clip.text || 'View this clip'}
								</Link>
							</p>
							<p class="text-sm text-fg-muted">
								{clip.author} ·
								<time datetime={clip.date}>{clip.dateLabel}</time>
							</p>
							{#if clip.tags.length > 0}
								<p class="text-sm text-accent">
									{clip.tags.map((tag) => `#${tag}`).join(' ')}
								</p>
							{/if}
						</div>
					</article>
				</li>
			{/each}
		</ul>
	</section>
{/if}
