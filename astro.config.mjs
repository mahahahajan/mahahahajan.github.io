import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mahahahajan.github.io',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
