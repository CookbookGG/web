<script lang="ts">
	import Button from '../Button.svelte';
	import Icon from '../Icon.svelte';
	import { drawerId } from './drawerId';
</script>

<div class="mobile-only shrink-0">
	<Button
		variant="ghost"
		size="icon"
		popovertarget={drawerId}
		controls={drawerId}
		label="Open navigation"
	>
		<Icon name="menu" />
	</Button>
</div>
