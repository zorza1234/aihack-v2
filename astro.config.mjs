import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: swap in the real production domain before you deploy.
export default defineConfig({
  site: 'https://aihack.in',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
