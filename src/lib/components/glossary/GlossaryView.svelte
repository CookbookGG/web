<script lang="ts">
	import PageHeader from '$lib/components/content/PageHeader.svelte';
	import Prose from '$lib/components/content/Prose.svelte';
	import type { Crumb } from '$lib/types/content';
	import type { Glossary } from '$lib/types/glossary';
	import { pageTitle } from '$lib/utils/strings/pageTitle';
	import GlossaryGroup from './GlossaryGroup.svelte';
	import GlossaryLetterNav from './GlossaryLetterNav.svelte';
	import { groupByLetter } from './utils/letters/groupByLetter';

	const { glossary, crumbs, title }: { glossary: Glossary; crumbs: Crumb[]; title: string } =
		$props();
	const groups = $derived(groupByLetter(glossary.terms));
</script>

<svelte:head>
	<title>{pageTitle(`${title} glossary`)}</title>
	<meta
		name="description"
		content="Definitions of {glossary.terms.length} terms used in the {title} cookbook"
	/>
</svelte:head>

<PageHeader {crumbs} />

<main class="flex max-w-measure flex-col gap-4">
	<h1 class="text-3xl font-bold">{title} glossary</h1>
	{#if glossary.introHtml}
		<Prose html={glossary.introHtml} as="div" />
	{/if}
	<GlossaryLetterNav {groups} />
	{#each groups as group (group.id)}
		<GlossaryGroup {group} />
	{/each}
</main>
