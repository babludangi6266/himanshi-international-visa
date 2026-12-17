import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import { site } from './src/config/site.js';

const lastmod = new Date().toISOString();

export default defineConfig({
  site: site.url,
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/photo-credits'),
      serialize: (item) => ({ ...item, lastmod }),
    }),
  ],
  build: { inlineStylesheets: 'always' },
});
