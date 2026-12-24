# Charles Gasse

Edit the biography in `src/pages/index.astro`. Add verified titles newest first
and set the public contact email in `src/data/site.ts`. The first title appears
above the earlier books. Keep artwork in `public/` and theme values in
`src/styles/theme.css`.

## Local development

Use Node 24.22.3 (`nvm use`) from the repository root.
Run `npm ci`, then `npm run dev`. For a static preview run
`npm run build` followed by `npm run preview`. Open the address Astro prints.

## Cloudflare Pages

In Workers & Pages, use the Pages Git integration and authorize the Cloudflare
GitHub app for `ugochimbo/gasse`. Check the existing project before creating one.
Set production branch `main`, preset Astro, root repository root (blank),
command `npm run build`, output `dist`, base `/`, and
`NODE_VERSION=24.22.3` for preview and production.
Allow preview deployments from feature branches. Check the deployment's branch
and commit, visit the generated preview, then wait for approval before merging
to main or changing domains. If initial setup cannot find a branch, check
GitHub for the ref and confirm GitHub app access before retrying.

Production builds on Cloudflare’s `main` branch enable indexing automatically
with the canonical origin `https://charlesgasse.com`. This does not depend on
Cloudflare environment variables. Local builds and feature branch deployments
remain noindex, with no canonical URLs or sitemap entries. Preview routes under
`/previews/` stay noindex even in production. Sharing images use absolute URLs.
Crawling stays allowed so search engines can read the indexing directives.

To simulate production and a branch preview locally, inspect dist after each
build and finish with the default local build.

```sh
CF_PAGES=1 CF_PAGES_BRANCH=main npm run build
CF_PAGES=1 CF_PAGES_BRANCH=feature/author-site npm run build
npm run build
```
