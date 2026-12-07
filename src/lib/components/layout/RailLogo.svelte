<script lang="ts">
	import logo from '$lib/assets/logo.svg';
	import { Link } from '$lib/ui';
</script>

<div
	class="sticky top-0 z-10 -mt-3 mb-3 w-full shrink-0 border-b border-border bg-surface px-1 pt-3 pb-3"
>
	<Link href="/" label="cookbook.gg" class="mx-auto flex size-9 items-center justify-center">
		<img src={logo} alt="" width="28" height="28" class="size-7" />
	</Link>
</div>
