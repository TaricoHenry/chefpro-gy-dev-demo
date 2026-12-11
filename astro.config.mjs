// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://taricohenry.github.io',
  base: '/chefpro-gy-dev-demo',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
