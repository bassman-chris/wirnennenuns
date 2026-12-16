// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages: https://bassman-chris.github.io/wirnennenuns
// Mit eigener Domain (wirnennenuns.at) später: site auf die Domain setzen und base entfernen.
export default defineConfig({
  site: 'https://bassman-chris.github.io',
  base: '/wirnennenuns',
  vite: {
    plugins: [tailwindcss()],
  },
});
