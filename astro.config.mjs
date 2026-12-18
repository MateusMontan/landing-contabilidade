import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Publicado no GitHub Pages em /landing-contabilidade. Em domínio próprio, troque "site" e remova "base".
export default defineConfig({
  site: 'https://mateusmontan.github.io',
  base: '/landing-contabilidade',
  vite: { plugins: [tailwindcss()] },
});
