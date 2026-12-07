import type { Crumb } from '$lib/types/content';

const escapeForScript = (json: string): string => json.replaceAll('<', '\\u003c');

const toListItem =
	(origin: string) =>
	({ title, href }: Crumb, index: number) => ({
		'@type': 'ListItem',
		position: index + 1,
		name: title,
		item: `${origin}${href}`
	});

export const breadcrumbJsonLd = (origin: string, crumbs: readonly Crumb[]): string =>
	`<script type="application/ld+json">${escapeForScript(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: crumbs.map(toListItem(origin))
		})
	)}</script>`;
