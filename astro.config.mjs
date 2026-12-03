import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'ja'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
