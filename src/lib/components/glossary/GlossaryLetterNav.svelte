<script lang="ts">
	import { Link } from '$lib/ui';
	import type { LetterGroup } from './utils/letters/groupByLetter';

	const { groups }: { groups: LetterGroup[] } = $props();
</script>

<nav aria-label="Glossary letters">
	<ul class="flex flex-wrap gap-2">
		{#each groups as group (group.id)}
			<li><Link href="#{group.id}" variant="chip">{group.letter}</Link></li>
		{/each}
	</ul>
</nav>
