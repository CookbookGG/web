import { homedir } from 'node:os';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';
import { watchContent } from './src/lib/server/content/dev/watchContent';
import { contentConfig } from './src/lib/server/content/vite/contentConfig';
import { resolveContentDir } from './src/lib/server/content/utils/env/resolveContentDir';
import { resolveIncludeDrafts } from './src/lib/server/content/utils/env/resolveIncludeDrafts';

const INDEX_MODULE = resolve('src/lib/server/content/index.ts');

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'CONTENT_');
  const contentDir = resolveContentDir(env, process.cwd(), homedir());
  const includeDrafts = resolveIncludeDrafts(env);

  return {
    plugins: [
      contentConfig({ contentDir, includeDrafts }),
      watchContent({ contentDir, indexModule: INDEX_MODULE }),
      tailwindcss(),
      sveltekit()
    ],
    server: {
      port: 3000
    },
    preview: {
      port: 3000
    }
  };
});
