<script lang="ts">
	import { page } from '$app/state';
	import { Link } from '$lib/ui';
</script>

<main class="mx-auto flex max-w-measure flex-col gap-4 p-6">
	<h1 class="text-2xl font-bold">{page.status}</h1>
	<p class="text-fg-muted">{page.error?.message}</p>
	<Link href="/">Back to the cookbooks</Link>
</main>
