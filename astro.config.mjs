// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import negocio from './src/data/negocio.json' with { type: 'json' };

export default defineConfig({
  site: negocio.sitioUrl,
  integrations: [
    sitemap({ filter: (page) => !page.includes('/gracias') }),
  ],
  vite: { plugins: [tailwindcss()] },
});
