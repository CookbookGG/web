<script lang="ts">
	import type { AsideLayoutProps } from './types';

	const { header, aside, children }: AsideLayoutProps = $props();
</script>

<div
	class={[
		'flex flex-col gap-6',
		aside && 'wide:grid wide:grid-cols-[minmax(0,var(--measure))_14rem] wide:gap-x-24'
	]}
>
	{#if header}
		<div class="wide:col-start-1">
			{@render header()}
		</div>
	{/if}
	{#if aside}
		<div
			class={[
				'max-w-measure wide:sticky wide:top-(--header-height) wide:col-start-2 wide:self-start',
				header ? 'wide:row-start-2' : 'wide:row-start-1'
			]}
		>
			{@render aside()}
		</div>
	{/if}
	<div class={['min-w-0 wide:col-start-1', header ? 'wide:row-start-2' : 'wide:row-start-1']}>
		{@render children()}
	</div>
</div>
