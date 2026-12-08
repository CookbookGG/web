<script lang="ts">
	import type { Snippet } from 'svelte';
	import { closeOnBackdropClick } from '../utils/dom/closeOnBackdropClick';

	let {
		open = $bindable(false),
		label,
		children
	}: { open?: boolean; label: string; children: Snippet } = $props();

	let dialog = $state<HTMLDialogElement>();
	let returnTarget: HTMLElement | null = null;

	const focusInput = (element: HTMLDialogElement): void =>
		element.querySelector<HTMLElement>('[data-command-input]')?.focus();

	const show = (element: HTMLDialogElement): void => {
		returnTarget = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		element.showModal();
		focusInput(element);
	};

	const restoreFocus = (): void => {
		if (document.activeElement === document.body) returnTarget?.focus({ preventScroll: true });
		returnTarget = null;
	};

	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) show(dialog);
		if (!open && dialog.open) dialog.close();
	});

	$effect(() => (dialog ? closeOnBackdropClick(dialog)(() => (open = false)) : undefined));
</script>

<dialog
	bind:this={dialog}
	data-command
	aria-label={label}
	onclose={() => {
		open = false;
		restoreFocus();
	}}
>
	{@render children()}
</dialog>
