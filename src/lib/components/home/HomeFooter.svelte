<script lang="ts">
	import { Link } from '$lib/ui';
	import { discordUrl, githubOrgUrl } from '$lib/config/links';
</script>

<footer
	class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-border px-5 py-8 text-sm text-fg-muted"
>
	<p class="max-w-prose">Community-written and open source.</p>
	<nav aria-label="Footer" class="flex flex-wrap gap-x-2 gap-y-1">
		<Link href={githubOrgUrl} variant="text">GitHub</Link>
		<Link href={discordUrl} variant="text">Discord</Link>
		<Link href="#contribute" variant="text">Contribute</Link>
	</nav>
</footer>
