import { defineConfig } from 'astro/config';

// Site entièrement statique : le dossier dist/ se dépose tel quel chez o2switch.
export default defineConfig({
  site: 'https://renov-toiture-lorraine.fr',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
