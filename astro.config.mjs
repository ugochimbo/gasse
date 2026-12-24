import { defineConfig } from 'astro/config';

// The approved public origin. Cloudflare branch previews remain unindexed.
const publicOrigin = 'https://charlesgasse.com';
const { CF_PAGES, CF_PAGES_BRANCH, ENABLE_INDEXING } = process.env;
const production = CF_PAGES === '1'
  ? CF_PAGES_BRANCH === 'main'
  : ENABLE_INDEXING === 'true';

export default defineConfig({
  output: 'static',
  base: '/',
  site: production ? publicOrigin : undefined,
  devToolbar: { enabled: false },
});
