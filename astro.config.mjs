// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Dark project — no sitemap. See AI_AGENTS.md ("Dark project — no crawling").
export default defineConfig({
  site: 'https://thecherians.com',
  integrations: [react()],
  output: 'static',
  vite: { plugins: [tailwindcss()] },
});
