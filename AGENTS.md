# Author site checklist

- Keep copy factual. Update the homepage in src/pages/index.astro and branding in src/data/site.ts and src/styles/theme.css.
- Add a page under src/pages using src/layouts/Site.astro with a unique title and description. Link it from related content or navigation in src/data/site.ts.
- Add the trailing-slash path to publicRoutes for indexing. Exclude redirects, fragments and previews.
- English is the only language. If translations are requested, keep English at root, prefix other locales, set the correct HTML language and add reciprocal links and sitemap alternates only for translated pages.
- Run the README builds. Verify rendered titles, descriptions, social images, mobile layout and keyboard links. In simulated production check each canonical and sitemap entry against its URL and confirm robots.txt advertises the sitemap. Confirm preview and local builds have noindex and no sitemap entries.
- Share the feature branch Pages preview for approval before merging to main. Leave domain changes for approval.
