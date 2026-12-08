# Cookbook web

A fully prerendered SvelteKit site built from the content in [CookbookGG/content](https://github.com/CookbookGG/content) and hosted on Vercel. There is no runtime API and no client-side markdown.

## Local development

Prerequisites: Node 22 and pnpm.

### Quick start

```sh
pnpm install
pnpm dev
```

The first run shallow-clones the content into `.content/` as read-only files and prints a hint about editing content.

### Editing content

Clone the content repo outside this repo, then point the site at it:

```sh
git clone git@github.com:CookbookGG/content.git ~/content
CONTENT_DIR=~/content pnpm dev
```

Or keep the setting in the gitignored `.env.local`:

```sh
cp .env.example .env.local
pnpm dev
```

The shell value of `CONTENT_DIR` wins over `.env.local`. Set `CONTENT_DRAFTS=1` to show draft sections in dev.

### Live reload

Editing any `.md`, section `.yaml`, `cookbook.yaml` or `redirects.yaml` under `CONTENT_DIR` reloads the browser with fresh content. Validation errors appear in the Vite error overlay and clear once the file is fixed. Other files, such as `README.md`, do not trigger a reload.

On WSL keep `~/content` on the Linux filesystem, because file watching does not work for `/mnt/c` paths.

### Validating before a content PR

```sh
CONTENT_DIR=~/content pnpm content:validate
```

or, without this repo:

```sh
npx --yes github:CookbookGG/content-tools#v1 validate ~/content
```

This is the same check that content CI and the web build run.

### Refreshing the read-only copy

```sh
pnpm content:fetch
```

### Testing against a content branch

```sh
CONTENT_REF=<branch> pnpm content:fetch
```

### Bumping content-tools

Edit the `#vX.Y.Z` pin of `@cookbookgg/content-tools` in `package.json` and run `pnpm install`.

## Theming

Every color comes from a semantic token. Nothing in `src/` hardcodes a color.

- Token values live in `src/lib/theme/tokens.css` (`--color-surface`, `--color-surface-raised`, `--color-text`, `--color-text-muted`, `--color-accent`, `--color-accent-contrast`, `--color-border`, `--color-danger`, `--color-danger-contrast`, `--color-shadow`). Changing a theme means changing these values, or overriding them under a selector such as `[data-theme='light']`.
- `src/lib/theme/tailwind.css` maps the tokens to Tailwind utilities (`bg-surface`, `text-fg`, `text-fg-muted`, `bg-accent`, `border-border`, `text-danger`). The default Tailwind palette is removed, so a raw palette class such as `bg-red-500` or `text-white` produces nothing.
- `src/lib/ui/theme.css` maps the same tokens onto the vendored component names (`primary`, `destructive`, `secondary`, `input`, `ring`) so the design-system layer follows the theme too.
- Spacing, radius, fonts and widths are tokens in the same file.

## Responsive conventions

Breakpoints are named and defined once in `src/lib/theme/breakpoints.css`: `desktop` (48rem) and `wide` (100rem), plus the `mobile` variant (below desktop). `src/lib/ui/responsive/breakpoints.ts` mirrors the values, and `pnpm lint` fails when they drift. The Tailwind defaults (`sm`, `md`, `lg`, `xl`, `2xl`) are removed.

1. Mobile first: base classes are mobile, and `desktop:` and `wide:` add to them. Use `mobile:` only for styles that must not leak upward.
2. Show and hide with `mobile-only`, `desktop-only` or `wide-only`.
3. Structural responsive changes (display, position, docking, grid columns, sticky) live only in `src/lib/ui` primitives: `Shell`, `ShellHeader`, `AsideLayout` and `Disclosure expandAt`. Other components may use `desktop:` and `wide:` for cosmetic tweaks such as padding, font size and max height.
4. Layouts that depend on a component's own width use container queries (`@container`, `@md:`), never viewport breakpoints.
5. Breakpoint values live only in `breakpoints.css`. CSS files use `@variant desktop`, `@variant wide` or `theme(--breakpoint-*)`, never raw pixel media queries.
6. CSS first: state that CSS can express (the mobile drawer, the TOC at wide widths) must work before hydration and with JavaScript off. The native popover is the single source of truth for the drawer.
7. JavaScript media logic is only `viewport` from `$lib/ui`, and only for behavior that CSS cannot express, such as closing the drawer on a breakpoint change or gating swipe. Read it only in effects, event handlers or attachments, never in markup.
8. Motion uses the `--motion-*` tokens and respects reduced motion. Anchor scrolling stays instant.

`scripts/responsive/check-responsive.mjs` runs as part of `pnpm lint` and enforces these rules.

## Clips

Posts live in the content repo as one markdown file per post under `posts/<cookbook>/<yyyy-mm-dd>-<id>.md`, with YAML frontmatter (`date`, `author`, `tags`, `draft`) and a root `authors.yaml`. Guides keep sibling YAML, posts use frontmatter.

- `/{cookbook}` is clips page 1, `/{cookbook}/clips/{n}` is page n (20 posts each) and `/{cookbook}/clips/tag/{tag}` (plus `/{n}`) lists one tag. `/{cookbook}/clips`, `/clips/1` redirect to the canonical URL.
- Every listing is prerendered and works without JavaScript. With JavaScript, scrolling appends the next pages from `/{cookbook}/clips/pages/{n}.json` (4 pages, then a Load more button).
- Search loads `/{cookbook}/clips/search.json` once, on first focus or when a tag chip is toggled. `#tag` terms are exact tag filters (AND), other terms must all appear in the post text, author name or tags. The query is shared through `?q=`.
- Tag pages with fewer than 3 posts, and tag pages beyond page 1, are `noindex, follow`. The sitemap lists listing pages and tag pages with 3 or more posts for listed cookbooks.
- A cookbook with no posts keeps the redirect to its first guide page and has no Clips entry.
- Budget (`budget.json`): total JS 85 KB, largest single page JS 60 KB, CSS 15 KB, largest HTML 50 KB and largest prerendered JSON 120 KB, all gzip.

## Hotkeys and quick switcher

### Default keys

| Keys                                        | Action id       | Effect                                             |
| ------------------------------------------- | --------------- | -------------------------------------------------- |
| `/`                                         | `search.focus`  | Focuses the clips search when the page has one     |
| `Escape`                                    | `field.blur`    | Leaves the focused text field                      |
| `Cmd+K` / `Ctrl+K`                          | `switcher.open` | Opens the quick switcher (and closes it when open) |
| `ArrowDown`, `Tab` / `ArrowUp`, `Shift+Tab` |                 | Move the selection in the switcher (wraps around)  |
| `Enter` / `Cmd+Enter`, `Ctrl+Enter`         |                 | Open the selection / open it in a new tab          |

### Adding an action

Add an entry to `src/lib/hotkeys/actions.ts` (description, `defaults`, optional `allowInInput`, `allowRepeat`, `preventDefault`, `fallback`). Then call `getHotkeys().register(id, handler)` inside an `$effect` of the owning component. A handler returns `false` to decline, which passes the key to the next handler, then to the `fallback` action, then to the browser.

### Combo syntax

Combos are `+` separated and case-insensitive: `mod+k`, `shift+/`, `alt+arrowdown`. `mod` is Cmd on Apple platforms and Ctrl elsewhere; `cmd`, `command`, `option`, `opt`, `control` and `esc` are aliases and a literal plus is `plus`. Canonical order is `alt+ctrl+meta+shift+key`. Keys match `event.key` (so `/` follows the layout) and fall back to `event.code` for non-ASCII layouts. Browser and OS combos in `src/lib/hotkeys/reserved.ts` cannot be bound.

### Overrides

Remapped actions are stored as JSON in `localStorage['cookbook:keymap:v1']`, for example `{"switcher.open": ["mod+j"], "search.focus": []}`. An empty array unbinds the action. Unknown ids, unparsable combos and reserved combos are dropped. There is no remapping UI yet. The header button is a search icon (aria-label "Search", `aria-keyshortcuts` Meta+K and Control+K) followed, at the desktop breakpoint and wider, by an `aria-hidden` key hint, "⌘K" on Apple platforms and "Ctrl K" elsewhere. The platform comes from a tiny inline script in `app.html` that sets `data-platform` before paint and CSS in `platform.css` picks the span, so there is no runtime platform code in the bundle. The hint always shows the default combo, even when it is remapped. The tooltip stays a plain "Search" because it cannot be platform-specific without runtime code.

### preventDefault, typing, IME and repeat

`preventDefault` is called only when a handler handled the key. Escape never prevents the default. Keys are ignored while composing (IME), inside an open `dialog`, after `defaultPrevented`, and while typing unless the action sets `allowInInput`. Held keys are ignored unless `allowRepeat`.

### Switcher data

`/switcher.json` lists listed cookbooks, folders and pages (about 7 KB gzip). `/{cookbook}/previews.json` holds excerpts and first images per cookbook (largest about 9 KB gzip). Both are fetched with `?v=<build version>` on first use.

### Scope and posts

The switcher is also available on the home page (header search button and Cmd+K / Ctrl+K), where there is no current cookbook, so it opens at the root: the list of all listed cookbooks. Picking a cookbook scopes into it without navigating. It is mounted by the home page and by the cookbook layout, and loads lazily in both. On cookbook pages it opens scoped to the current cookbook, shown as plain text in the breadcrumb row. ArrowRight (caret at the end) on a highlighted cookbook or folder drills into it, and clicking a folder crumb returns to that level. ArrowLeft at the start or Backspace on an empty input keeps going up: folders first, then the cookbook itself, which lands on the root where the cookbooks are listed and filtered by what you type (Enter, click or ArrowRight on a cookbook only scopes the search to it, clears the query and keeps the dialog open; the page changes only when you pick a page, folder, post or glossary row). The root is transient: closing the switcher resets the scope to the current cookbook. An empty query lists the children of the current chip. Scope changes are announced in the polite status line ("Scope: Fox, Basics, 12 results", "Scope: all cookbooks, 10 results").

Clips posts are searchable too, by text, author, tags and `#tag`. `/{cookbook}/clips/switcher.json` holds a compact excerpt per post (about 160 characters) plus the first media url and kind, and is fetched with `?v=` after the first typed character. Post fields are weighted tag exact match, then tag partial match, author, word-prefix in the text and substring in the text, so a tagged post outranks one that only mentions the word; a `#tag` term matches tags only, and equal scores list newest first. Typed queries show two independently ranked sections in one continuous keyboard list: "Guides" (cookbooks, folders, pages, the glossary page and terms, up to 8) and "Posts" (up to 10), each header with its count; an empty section is hidden, and a "Searching posts…" line shows while the posts shard loads. The status line reads "N guides, M posts". Selecting a post opens its listing page at `#post-{id}`. The preview pane plays the first video (muted, looped) or shows the first image, with `no-referrer`, and falls back to "Media unavailable" when it fails to load. Posts without text are titled "<author> clip · <date>". Matching needs a substring or word prefix; acronyms (2-4 letters) match short titles by word initials, and a looser contiguous-run match is used only when nothing else matches. Only contiguous matched ranges are highlighted. Rows directly under the current chip show the item type or page count, other rows show their parent path.

### Glossary

Cookbooks with a glossary get a "Glossary" row (`/{cookbook}/glossary`) and each term or alias is searchable, selecting a term opens `/{cookbook}/glossary#{slug}`. Terms come from `/{cookbook}/glossary/switcher.json` (under 1 KB gzip each), fetched lazily after the first typed character or when a glossary row is previewed. The preview renders the same table as the page through `glossaryTableHtml` and `Prose`, with the selected term row tinted and matches highlighted in the term column only (definition HTML is not highlighted).

### Adding a provider

Add a kind to `SwitcherKind` in `src/lib/components/switcher/types.ts`, a `SwitcherProvider` under `providers/`, and a preview component registered in `previews/index.ts` (the type checker enforces it).

### Accessibility

The switcher is a native modal `dialog` with a combobox input and a listbox of real links. Tab and Shift+Tab move the selection while the dialog is open; Escape always closes it and returns focus to the previous element. The preview pane is hidden from assistive technology and below the desktop breakpoint.

## Glossary

A cookbook with `cookbooks/<cookbook>/glossary.yaml` in the content repo gets a glossary page at `/{cookbook}/glossary` (static HTML) and `/{cookbook}/glossary.json` (the tooltip data). Other cookbooks have no glossary page, no sidebar entry and return 404 there. The sidebar shows a Glossary link next to Clips when the cookbook has terms.

- Matching: every occurrence of a term, alias or generated plural in that cookbook's guide pages and clips posts becomes `<a class="gl" href="/{cookbook}/glossary#{slug}">`. Whole words only, longest form first, case-insensitive unless the term sets `caseSensitive`. The plugin runs after sanitize, so it only touches text nodes.
- Never linked: headings, existing links, `code`, `pre`, `kbd`, `samp`, media blocks, captions, `sup`, `button`, `summary`, and the glossary page itself.
- Opt-outs: `glossaryLinks: false` in a page or post frontmatter, and `link: false` on a term.
- Tooltip: terms are underlined with a dotted line. One delegated listener set per `Prose` container loads the tooltip chunk on the first hover, focus or tap, fetches `glossary.json` once and shows a single `popover="manual"` element. Mouse shows after 300 ms and stays open while hovered, keyboard focus shows it and Escape hides it, touch needs a second tap to follow the link. Without JavaScript the links go to the glossary entries.
- Budget: the tooltip chunk is lazy and never linked from HTML. After the budget check, `scripts/budget/report-glossary-links.mjs` prints the 10 pages with most term links and fails the build when a page with links is within 1 KB of the HTML limit.

## Build

```sh
pnpm build
```

The build fetches content, validates it, prerenders every page and then checks the bundle size budget in `budget.json`.

## Vercel setup checklist

- Framework preset: SvelteKit.
- Node.js version: 22.
- Build command: `pnpm build`.
- Environment variable `CONTENT_TOKEN`, only if the content repo is private.
- A Deploy Hook created in the Vercel project settings and stored as the content repo secret `VERCEL_DEPLOY_HOOK_URL`, so a push to content `main` redeploys the site.
