import { defineConfig } from 'astro/config';

const { ASTRO_SITE, CF_PAGES, CF_PAGES_BRANCH, ENABLE_INDEXING } = process.env;
const production = ENABLE_INDEXING === 'true' && (!CF_PAGES || CF_PAGES_BRANCH === 'main');
const origin = ASTRO_SITE && new URL(ASTRO_SITE);
if (origin && (origin.protocol !== 'https:' || origin.hostname.endsWith('.pages.dev') ||
    origin.hostname === 'localhost' || origin.href !== origin.origin + '/')) {
  throw new Error('ASTRO_SITE must be the final HTTPS origin.');
}

export default defineConfig({
  output: 'static',
  base: '/',
  site: production && origin ? origin.origin : undefined,
  devToolbar: { enabled: false },
});
