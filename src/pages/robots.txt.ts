import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const rules = import.meta.env.MODE === 'launch'
    ? `Allow: /\n\nSitemap: ${new URL('/sitemap.xml', site)}`
    : 'Disallow: /';

  return new Response(`User-agent: *\n${rules}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
