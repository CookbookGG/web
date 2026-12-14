<script lang="ts">
	import Glossary from '@lucide/svelte/icons/book-a';
	import Chevron from '@lucide/svelte/icons/chevron-right';
	import Clips from '@lucide/svelte/icons/film';
	import Copied from '@lucide/svelte/icons/check';
	import Share from '@lucide/svelte/icons/forward';
	import File from '@lucide/svelte/icons/file';
	import FolderOpen from '@lucide/svelte/icons/folder-open';
	import Folder from '@lucide/svelte/icons/folder';
	import Menu from '@lucide/svelte/icons/menu';
	import Resources from '@lucide/svelte/icons/link';
	import Search from '@lucide/svelte/icons/search';
	import Close from '@lucide/svelte/icons/x';
	import type { IconName, IconProps } from './types';

	const icons = {
		folder: Folder,
		'folder-open': FolderOpen,
		chevron: Chevron,
		file: File,
		menu: Menu,
		clips: Clips,
		glossary: Glossary,
		resources: Resources,
		search: Search,
		close: Close,
		share: Share,
		copied: Copied,
		switcher: Search
	} satisfies Record<IconName, typeof Folder>;

	const { name, class: className }: IconProps = $props();
	const Component = $derived(icons[name]);
</script>

<Component aria-hidden="true" class={['size-4 shrink-0', className]} />
