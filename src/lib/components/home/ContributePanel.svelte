<script lang="ts">
	import { Link } from '$lib/ui';
	import { contentRepoUrl, discordUrl } from '$lib/config/links';
	import { postFileSample } from './utils/postFileSample';
</script>

<section
	id="contribute"
	aria-labelledby="contribute-title"
	class="mx-auto w-full max-w-6xl scroll-mt-4 px-5 pt-10 pb-16"
>
	<div
		class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] gap-10 rounded-lg border border-border bg-surface-raised p-6 desktop:p-10"
	>
		<div class="flex min-w-0 flex-col gap-4">
			<p class="text-sm font-semibold tracking-wider text-accent uppercase">Contribute</p>
			<h2 id="contribute-title" class="text-3xl leading-tight font-bold">
				Add your own guide or clip.
			</h2>
			<p class="text-fg-muted">
				No code needed. Write in Markdown from your browser on GitHub and open a pull request. A
				maintainer reviews it before it goes live.
			</p>
			<ol class="flex list-decimal flex-col gap-2 pl-5">
				<li>Open the content repo and add a file.</li>
				<li>Write your post or guide in Markdown.</li>
				<li>Open a pull request and wait for review.</li>
			</ol>
			<div class="flex flex-wrap gap-3 pt-2">
				<Link href={contentRepoUrl} variant="primary">Read the contributing guide</Link>
				<Link href={discordUrl} variant="outline">Join the Discord</Link>
			</div>
		</div>
		<div class="min-w-0">
			<p class="mb-2 text-sm text-fg-muted">{postFileSample.path}</p>
			<pre
				class="overflow-x-auto rounded-md border border-border bg-surface p-5 font-mono text-sm leading-relaxed"><code
					>{postFileSample.body}</code
				></pre>
		</div>
	</div>
</section>
