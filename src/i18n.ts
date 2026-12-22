// Portuguese is the default and lives at the root; English lives under /en (RF-SITE-42).
// The visitor chooses the language with a link. There is no detection, script or cookie.
export const LANGS = ['pt', 'en'] as const;
export type Lang = (typeof LANGS)[number];

/** The tabs of the header. The other pages are only in the footer. */
export const TABS = ['home', 'services', 'process', 'about', 'contacts'] as const;
export const PAGES = [...TABS, 'privacy'] as const;
export type Page = (typeof PAGES)[number];

const PATHS: Record<Lang, Record<Page, string>> = {
  pt: {
    home: '/',
    services: '/servicos',
    process: '/como-funciona',
    about: '/sobre',
    contacts: '/contactos',
    privacy: '/privacidade',
  },
  en: {
    home: '/en',
    services: '/en/services',
    process: '/en/how-it-works',
    about: '/en/about',
    contacts: '/en/contact',
    privacy: '/en/privacy',
  },
};

export const HTML_LANG: Record<Lang, string> = { pt: 'pt-PT', en: 'en' };

export function path(lang: Lang, page: Page): string {
  return PATHS[lang][page];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'pt' ? 'en' : 'pt';
}
