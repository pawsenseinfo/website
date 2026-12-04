import type { APIRoute } from 'astro';
import { routes } from '../content/routes';

export const GET: APIRoute = ({ site }) => {
  const entries = Object.values(routes).flatMap((translations) => {
    const alternates = { ...translations, 'x-default': translations.tr };
    const links = Object.entries(alternates).map(([lang, path]) =>
      `    <xhtml:link rel="alternate" hreflang="${lang}" href="${new URL(path, site)}" />`
    ).join('\n');

    return Object.values(translations).map((path) =>
      `  <url>\n    <loc>${new URL(path, site)}</loc>\n${links}\n  </url>`
    );
  });

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
