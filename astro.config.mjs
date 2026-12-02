// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

export default defineConfig({
  site: 'https://www.chemap.cz',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
  integrations: [
    // Content admin (Sanity Studio) at /admin. Pages read Sanity at build time; publishing in the
    // admin triggers a new Vercel build through a webhook.
    sanity({
      projectId: 'djb9hlq9',
      dataset: 'production',
      apiVersion: '2025-02-19',
      useCdn: false,
      studioBasePath: '/admin',
      studioRouterHistory: 'hash',
    }),
    react(),
  ],
  // All pages stay static; only /api/kontakt (contact form) runs on the server.
  adapter: vercel(),
});
