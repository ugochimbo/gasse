# Gasse

English, static Astro author homepage. Replace the provisional name in
`src/data/site.ts` and the book and biography placeholders in
`src/pages/index.astro`. Theme values live in `src/styles/theme.css`.
Keep the local book icon, landscape variants and social artwork in `public/` in sync.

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

Local builds and Pages previews default to noindex. Crawling is allowed so
robots can read that directive. No canonical or sitemap URLs are emitted
until launch. After approval, set production-only `ASTRO_SITE` to the final
HTTPS origin and `ENABLE_INDEXING=true` and rebuild. Keep both unset in previews.

Simulate launch and a branch preview locally with a reserved example domain.
Inspect dist after each build and finish with the default build.

```sh
CF_PAGES=1 CF_PAGES_BRANCH=main ENABLE_INDEXING=true ASTRO_SITE=https://author.example npm run build
CF_PAGES=1 CF_PAGES_BRANCH=feature/author-site ENABLE_INDEXING=true ASTRO_SITE=https://author.example npm run build
npm run build
```
