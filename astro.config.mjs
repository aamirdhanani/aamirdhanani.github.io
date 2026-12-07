import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aamirdhanani.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !/\/(aom|msca|journal)\//.test(p) })],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
});
