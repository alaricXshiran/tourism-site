import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { hosting } from './src/config/site.ts';
import { langs } from './src/i18n/languages.ts';

// The address comes from src/config/site.ts, so there is only one place to change it.
export default defineConfig({
  site: hosting.site,
  base: hosting.base,
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' }, // small stylesheet, so it ships inside each page and loads faster
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: Object.fromEntries(langs.map((l) => [l, l])) },
    }),
  ],
});
