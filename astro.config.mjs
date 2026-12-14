import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import { site } from './src/config/site.js';

export default defineConfig({
  site: site.url,
  integrations: [react(), sitemap()],
  build: { inlineStylesheets: 'always' },
});
