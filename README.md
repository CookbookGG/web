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
