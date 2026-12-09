import prettier from 'eslint-config-prettier';
import { includeIgnoreFile } from '@eslint/compat';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import { fileURLToPath } from 'node:url';
import ts from 'typescript-eslint';
import svelteConfig from './svelte.config.js';

const gitignorePath = fileURLToPath(new URL('./.gitignore', import.meta.url));

export default ts.config(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs.recommended,
	prettier,
	...svelte.configs.prettier,
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node }
		},
		rules: {
			// typescript-eslint strongly recommend that you do not use the no-undef lint rule on TypeScript projects.
			// see: https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser,
				svelteConfig
			}
		}
	},
	{
		files: ['src/**/*.{ts,svelte}'],
		ignores: ['src/lib/ui/**'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					patterns: [
						'bits-ui',
						'bits-ui/*',
						'@lucide/svelte',
						'@lucide/svelte/*',
						'$lib/ui/_vendor',
						'$lib/ui/_vendor/*',
						'**/ui/_vendor/**'
					]
				}
			]
		}
	},
	{
		files: ['src/lib/ui/**/*.svelte'],
		rules: { 'svelte/no-navigation-without-resolve': 'off' }
	},
	{
		files: [
			'src/lib/components/search/utils/url/queryParam.ts',
			'src/lib/components/switcher/utils/navigate/goToHref.ts'
		],
		rules: { 'svelte/no-navigation-without-resolve': 'off' }
	},
	{
		files: [
			'src/lib/components/content/Prose.svelte',
			'src/lib/components/content/Breadcrumbs.svelte',
			'src/routes/+page.svelte',
			'src/lib/components/meta/HeadHtml.svelte'
		],
		rules: { 'svelte/no-at-html-tags': 'off' }
	}
);
