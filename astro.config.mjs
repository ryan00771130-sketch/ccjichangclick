import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ccjichang.click',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/go/'),
    }),
  ],
});
