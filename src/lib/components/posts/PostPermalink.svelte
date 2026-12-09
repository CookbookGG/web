<script lang="ts">
	import { isPlainPrimaryClick } from '$lib/actions/utils/youtube/isPlainPrimaryClick';
	import { Icon, Link } from '$lib/ui';
	import { canCopy, copyLink } from './utils/share/copyLink';

	const COPIED_MS = 2000;

	const { href }: { href: string } = $props();
	let copied = $state(false);

	const showCopied = (): void => {
		copied = true;
		setTimeout(() => (copied = false), COPIED_MS);
	};

	const onclick = (event: MouseEvent): void => {
		if (!isPlainPrimaryClick(event) || !canCopy()) return;
		event.preventDefault();
		void copyLink(href).then(showCopied, () => window.location.assign(href));
	};
</script>

<Link {href} {onclick} variant="text" class="inline-flex self-center px-0 py-0">
	<Icon name={copied ? 'copied' : 'share'} class="size-3.5" />
	<span class="sr-only" aria-live="polite">{copied ? 'link copied' : 'copy link'}</span>
</Link>
