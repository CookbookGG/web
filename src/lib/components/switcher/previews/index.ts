import type { Component } from 'svelte';
import type { SwitcherData, SwitcherItem, SwitcherKind } from '../types';
import CookbookPreview from './CookbookPreview.svelte';
import FolderPreview from './FolderPreview.svelte';
import GlossaryPreview from './GlossaryPreview.svelte';
import PagePreview from './PagePreview.svelte';
import PostPreview from './PostPreview.svelte';

type PreviewProps = { item: SwitcherItem; data: SwitcherData };

export const previewByKind: Record<SwitcherKind, Component<PreviewProps>> = {
	cookbook: CookbookPreview,
	folder: FolderPreview,
	page: PagePreview,
	post: PostPreview,
	glossary: GlossaryPreview,
	term: GlossaryPreview
};
