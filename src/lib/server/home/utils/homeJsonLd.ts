const escapeForScript = (json: string): string => json.replaceAll('<', '\\u003c');

export const homeJsonLd = (origin: string, description: string): string =>
	`<script type="application/ld+json">${escapeForScript(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			name: 'cookbook.gg',
			url: origin,
			description
		})
	)}</script>`;
