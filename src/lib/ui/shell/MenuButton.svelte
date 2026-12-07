<script lang="ts">
	import Button from '../Button.svelte';
	import Icon from '../Icon.svelte';
	import { drawerId } from './drawerId';
</script>

<div class="mobile-only mb-4">
	<Button popovertarget={drawerId} controls={drawerId} label="Open navigation">
		<Icon name="menu" />
		Menu
	</Button>
</div>
