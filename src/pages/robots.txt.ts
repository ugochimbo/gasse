import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => new Response(
  'User-agent: *\nAllow: /\n' +
  (import.meta.env.PROD && site ? 'Sitemap: ' + new URL('/sitemap.xml', site) + '\n' : '')
);
