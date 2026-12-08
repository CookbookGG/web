import type { Snippet } from 'svelte';
import type { ClassValue } from 'svelte/elements';
import type { Breakpoint } from './responsive/breakpoints';

export type ButtonProps = {
	variant?: 'primary' | 'ghost';
	size?: 'default' | 'icon';
	type?: 'button' | 'submit';
	popovertarget?: string;
	controls?: string;
	label?: string;
	title?: string;
	keyshortcuts?: string;
	onclick?: () => void;
	class?: string;
	children: Snippet;
};

export type LinkProps = {
	href: string;
	variant?: 'item' | 'text' | 'chip' | 'primary' | 'outline';
	current?: boolean;
	pressed?: boolean;
	label?: string;
	rel?: 'prev' | 'next';
	onclick?: (event: MouseEvent) => void;
	class?: ClassValue;
	children: Snippet;
};

export type DisclosureProps = {
	open?: boolean;
	expandAt?: Breakpoint;
	chevron?: boolean;
	chevronInline?: boolean;
	summaryClass?: string;
	class?: string;
	summary: Snippet;
	children: Snippet;
};

export type AsideLayoutProps = {
	header?: Snippet;
	aside?: Snippet;
	children: Snippet;
};

export type IconName =
	| 'folder'
	| 'folder-open'
	| 'chevron'
	| 'file'
	| 'menu'
	| 'clips'
	| 'glossary'
	| 'search'
	| 'close'
	| 'switcher';

export type IconProps = {
	name: IconName;
	class?: string;
};

export type ShellProps = {
	navLabel: string;
	nav: Snippet;
	toolbar?: Snippet;
	overlay?: Snippet;
	children: Snippet;
};

export type ShellHeaderProps = {
	children?: Snippet;
};

export type DrawerController = {
	readonly open: boolean;
	show: () => void;
	hide: () => void;
	toggle: () => void;
	register: (el: HTMLElement) => () => void;
};

export type SearchFieldProps = {
	value?: string;
	label: string;
	placeholder?: string;
	onkeydown?: (event: KeyboardEvent) => void;
	onclear?: () => void;
	clearLabel?: string;
	class?: string;
};

export type AvatarProps = {
	src?: string;
	fallback: string;
	seed?: string;
	size?: 'sm' | 'md';
	/** 'icon' shows the full image uncropped, without a circular mask. */
	variant?: 'person' | 'icon';
	class?: string;
};

export type PaginationPage = { href: string; label: string; current: boolean };

export type PaginationProps = {
	label: string;
	prev?: string;
	next?: string;
	pages: PaginationPage[];
};

export type TooltipLinksOptions = {
	selector: string;
	describe: (anchor: HTMLAnchorElement) => Promise<string | null>;
	tapHint: string;
	showDelay?: number;
	hideDelay?: number;
};

export type TooltipLinksController = {
	handle: (event: Event) => void;
	destroy: () => void;
};

export type KbdProps = {
	apple: string[];
	other: string[];
	class?: string;
};

export type CommandPaletteProps<T> = {
	open?: boolean;
	label: string;
	placeholder: string;
	query?: string;
	items: readonly T[];
	activeIndex?: number;
	keyOf: (item: T) => string;
	hrefOf: (item: T) => string;
	onselect: (item: T, target: 'self' | 'blank') => void;
	status: string;
	heading?: string;
	sectionOf?: (entry: T) => string;
	trailing?: Snippet;
	hint?: string;
	closeLabel?: string;
	item: Snippet<[T, boolean]>;
	preview?: Snippet<[T]>;
	previewPlaceholder?: string;
	empty?: Snippet;
	crumbs?: readonly CommandCrumb[];
	crumbsLabel?: string;
	oncrumb?: (index: number) => void;
	drillable?: (item: T) => boolean;
	ondrill?: (item: T) => void;
	onascend?: () => void;
};

export type CommandCrumb = { key: string; label: string; fixed?: boolean };
