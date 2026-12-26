import { defineConfig } from 'astro/config';

// Adresse finale : https://salomeakp.github.io/portfolio/
export default defineConfig({
  site: 'https://salomeakp.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
