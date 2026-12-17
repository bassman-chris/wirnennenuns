// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages mit eigener Domain https://wirnennenuns.at (DNS bei World4You).
export default defineConfig({
  site: 'https://wirnennenuns.at',
  base: '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
