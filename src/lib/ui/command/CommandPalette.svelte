<script lang="ts" generics="T">
	import Icon from '../Icon.svelte';
	import type { CommandPaletteProps } from '../types';
	import { keyIntent, type KeyIntent } from '../utils/command/keyIntent';
	import { optionId } from '../utils/command/optionId';
	import { stepIndex } from '../utils/command/stepIndex';
	import { scrollOptionIntoView } from '../utils/dom/scrollOptionIntoView';
	import CommandDialog from './CommandDialog.svelte';

	let {
		open = $bindable(false),
		query = $bindable(''),
		activeIndex = $bindable(0),
		label,
		placeholder,
		items,
		keyOf,
		hrefOf,
		onselect,
		status,
		heading,
		hint,
		closeLabel = 'Close',
		item,
		preview,
		empty
	}: CommandPaletteProps<T> = $props();

	const listId = $props.id();
	const hintId = `${listId}-hint`;

	let list = $state<HTMLElement>();

	const activeItem = $derived(items[activeIndex]);
	const activeId = $derived(
		activeItem === undefined ? undefined : optionId(listId, keyOf(activeItem))
	);

	const move = (delta: number): void => {
		activeIndex = stepIndex(activeIndex, delta, items.length);
	};

	const select = (target: 'self' | 'blank'): void => {
		if (activeItem !== undefined) onselect(activeItem, target);
	};

	const actions: Readonly<Record<KeyIntent, () => void>> = {
		next: () => move(1),
		prev: () => move(-1),
		open: () => select('self'),
		'open-blank': () => select('blank'),
		close: () => (open = false)
	};

	const onkeydown = (event: KeyboardEvent): void => {
		const intent = keyIntent(event);
		if (intent === undefined) return;
		event.preventDefault();
		actions[intent]();
	};

	const isPlainClick = (event: MouseEvent): boolean =>
		event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

	const onoptionclick = (event: MouseEvent, entry: T): void => {
		if (!isPlainClick(event)) return;
		event.preventDefault();
		onselect(entry, 'self');
	};

	$effect(() => {
		if (list && activeId) scrollOptionIntoView(list, activeId);
	});
</script>

<CommandDialog bind:open {label}>
	<div data-command-surface>
		<div data-command-header>
			<input
				data-command-input
				role="combobox"
				type="text"
				aria-expanded="true"
				aria-controls={listId}
				aria-autocomplete="list"
				aria-activedescendant={activeId}
				aria-describedby={hintId}
				aria-label={label}
				{placeholder}
				autocomplete="off"
				autocapitalize="off"
				spellcheck="false"
				enterkeyhint="go"
				bind:value={query}
				oninput={() => (activeIndex = 0)}
				{onkeydown}
				class="h-12 min-w-0 flex-1 bg-transparent px-4 text-base text-fg outline-none placeholder:text-fg-muted"
			/>
			<button
				type="button"
				tabindex="-1"
				aria-label={closeLabel}
				onclick={() => (open = false)}
				class="mobile-only me-2 inline-flex size-9 shrink-0 items-center justify-center rounded-full text-fg-muted hover:text-fg"
			>
				<Icon name="close" />
			</button>
		</div>
		<div data-command-body>
			<div data-command-results>
				{#if heading}
					<p class="px-4 pt-2 pb-1 text-xs font-medium text-fg-muted">{heading}</p>
				{/if}
				<div bind:this={list} id={listId} role="listbox" aria-label={label} class="px-2 pb-2">
					{#each items as entry, index (keyOf(entry))}
						<a
							id={optionId(listId, keyOf(entry))}
							role="option"
							tabindex="-1"
							href={hrefOf(entry)}
							aria-selected={index === activeIndex}
							onpointermove={() => (activeIndex = index)}
							onclick={(event) => onoptionclick(event, entry)}
							class="block rounded-md px-2 py-1.5 text-fg aria-selected:bg-surface aria-selected:text-accent"
						>
							{@render item(entry, index === activeIndex)}
						</a>
					{/each}
				</div>
				{#if items.length === 0}
					{@render empty?.()}
				{/if}
			</div>
			{#if preview}
				<aside data-command-preview aria-hidden="true">
					{#if activeItem !== undefined}
						{@render preview(activeItem)}
					{/if}
				</aside>
			{/if}
		</div>
		<p id={hintId} data-command-hint>{hint}</p>
		<p role="status" class="sr-only">{status}</p>
	</div>
</CommandDialog>
