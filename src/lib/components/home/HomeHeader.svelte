<script lang="ts">
	import logo from '$lib/assets/logo.svg';
	import SwitcherButton from '$lib/components/switcher/SwitcherButton.svelte';
	import { Link } from '$lib/ui';
</script>

<header class="mx-auto flex w-full max-w-6xl items-center justify-between gap-x-8 px-5 py-4">
	<Link href="/" label="cookbook.gg home" class="flex items-center gap-2.5 px-0 py-1">
		<img src={logo} alt="" width="32" height="32" class="size-8" />
		<span class="text-xl font-bold">cookbook.gg</span>
	</Link>
	<nav aria-label="Main" class="desktop-only flex flex-1 gap-x-2">
		<Link href="#cookbooks" variant="text">Cookbooks</Link>
		<Link href="#start" variant="text">Start here</Link>
		<Link href="#clips" variant="text">Clips</Link>
		<Link href="#contribute" variant="text">Contribute</Link>
	</nav>
	<SwitcherButton />
</header>
