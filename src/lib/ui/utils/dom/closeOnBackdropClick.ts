export const closeOnBackdropClick =
	(dialog: HTMLDialogElement) =>
	(onclose: () => void): (() => void) => {
		const listener = (event: MouseEvent): void => {
			if (event.target === dialog) onclose();
		};
		dialog.addEventListener('click', listener);
		return () => dialog.removeEventListener('click', listener);
	};
