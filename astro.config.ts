import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://castrosfix.pt',
  trailingSlash: 'never',
  // Nothing is inlined: the CSP allows only files of the site itself (docs/05-architecture.md, RF-SITE-36).
  build: { format: 'preserve', inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
