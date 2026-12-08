<script lang="ts" generics="T">
	import Icon from '../Icon.svelte';
	import type { CommandPaletteProps } from '../types';
	import { keyIntent, type KeyIntent } from '../utils/command/keyIntent';
	import { scopeIntent, type ScopeIntent } from '../utils/command/scopeIntent';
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
		sectionOf,
		trailing,
		hint,
		closeLabel = 'Close',
		item,
		preview,
		previewPlaceholder = 'No preview',
		empty,
		crumbs = [],
		crumbsLabel = 'Search scope',
		oncrumb,
		drillable,
		ondrill,
		onascend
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

	const scopeActions: Readonly<Record<ScopeIntent, () => void>> = {
		drill: () => activeItem !== undefined && ondrill?.(activeItem),
		ascend: () => onascend?.()
	};

	const onscopekey = (event: KeyboardEvent): boolean => {
		const input = event.currentTarget as HTMLInputElement;
		const intent = scopeIntent(event, input, {
			canAscend: crumbs.length > 0 && onascend !== undefined,
			canDrill:
				activeItem !== undefined && ondrill !== undefined && drillable?.(activeItem) === true
		});
		if (intent === undefined) return false;
		event.preventDefault();
		scopeActions[intent]();
		return true;
	};

	const onkeydown = (event: KeyboardEvent): void => {
		if (onscopekey(event)) return;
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
			{#if crumbs.length > 0}
				<nav
					aria-label={crumbsLabel}
					class="max-w-[55%] min-w-0 shrink-0 overflow-x-auto ps-2 [scrollbar-width:none]"
					{@attach (element) => {
						void crumbs.length;
						element.scrollLeft = element.scrollWidth;
					}}
				>
					<ol class="flex items-center gap-0.5 text-sm whitespace-nowrap">
						{#each crumbs as crumb, index (crumb.key)}
							<li class="flex items-center gap-0.5">
								{#if crumb.fixed}
									<span class="px-1.5 py-1 text-fg">{crumb.label}</span>
								{:else}
									<button
										type="button"
										tabindex="-1"
										aria-current={index === crumbs.length - 1 ? 'location' : undefined}
										onclick={() => oncrumb?.(index)}
										class="px-1.5 py-1 text-fg-muted hover:text-fg aria-[current=location]:text-fg"
									>
										{crumb.label}
									</button>
								{/if}
								<span aria-hidden="true" class="text-fg-muted">/</span>
							</li>
						{/each}
					</ol>
				</nav>
			{/if}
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
				class="h-12 min-w-24 flex-1 bg-transparent px-3 text-base text-fg outline-none placeholder:text-fg-muted"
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
			<div data-command-results class="scroll-thin">
				{#if heading}
					<p class="px-4 pt-2 pb-1 text-xs font-medium text-fg-muted">{heading}</p>
				{/if}
				<div
					bind:this={list}
					id={listId}
					role="listbox"
					aria-label={label}
					class="flex flex-col gap-1 px-2 py-3"
				>
					{#each items as entry, index (keyOf(entry))}
						{#if sectionOf && (index === 0 || sectionOf(items[index - 1]) !== sectionOf(entry))}
							<div
								role="presentation"
								class="scroll-mt-3 px-2 pt-3 pb-1 text-xs font-medium text-fg-muted first:pt-0"
							>
								{sectionOf(entry)}
							</div>
						{/if}
						<a
							id={optionId(listId, keyOf(entry))}
							role="option"
							tabindex="-1"
							href={hrefOf(entry)}
							aria-selected={index === activeIndex}
							onpointermove={() => (activeIndex = index)}
							onclick={(event) => onoptionclick(event, entry)}
							class="block rounded-md border-s-2 border-transparent px-3 py-2 text-fg no-underline visited:text-fg aria-selected:border-accent aria-selected:bg-surface"
						>
							{@render item(entry, index === activeIndex)}
						</a>
					{/each}
				</div>
				{@render trailing?.()}
				{#if items.length === 0}
					{@render empty?.()}
				{/if}
			</div>
			{#if preview}
				<aside data-command-preview class="scroll-thin" aria-hidden="true">
					{#if activeItem !== undefined}
						{@render preview(activeItem)}
					{:else}
						<p class="text-sm text-fg-muted">{previewPlaceholder}</p>
					{/if}
				</aside>
			{/if}
		</div>
		<p id={hintId} class="sr-only">{hint}</p>
		<p role="status" class="sr-only">{status}</p>
	</div>
</CommandDialog>
