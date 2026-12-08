export const focusClipsSearch = (form: HTMLFormElement | undefined): boolean => {
	const input = form?.querySelector('input');
	if (!input || input.closest('[inert]')) return false;
	input.focus();
	input.select();
	return true;
};
