<script lang="ts">
	import { Avatar } from '$lib/ui';
	import type { Author } from '$lib/types/posts';

	const { author }: { author: Author } = $props();
</script>

<div class="flex items-center gap-2 text-sm">
	<Avatar src={author.avatar} fallback={author.initials} size="sm" />
	<span class="font-medium">{author.name}</span>
	{#each author.links as link (link.kind)}
		<a
			href={link.href}
			target="_blank"
			rel="external nofollow ugc noopener noreferrer"
			class="text-fg-muted underline-offset-4 outline-offset-2 hover:text-fg hover:underline focus-visible:outline-2 focus-visible:outline-accent"
		>
			{link.kind}
		</a>
	{/each}
</div>
