import type { APIRoute } from 'astro';
import { HTML_LANG, LANGS, PAGES, path } from '../i18n';

/** Every page in both languages, each with a link to the other one. */
export const GET: APIRoute = ({ site }) => {
  const url = (to: string) => new URL(to, site).href;
  const entries = PAGES.flatMap((page) =>
    LANGS.map((lang) => {
      const alternates = LANGS.map(
        (item) =>
          `<xhtml:link rel="alternate" hreflang="${HTML_LANG[item]}" href="${url(path(item, page))}"/>`,
      ).join('');
      return `<url><loc>${url(path(lang, page))}</loc>${alternates}</url>`;
    }),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
