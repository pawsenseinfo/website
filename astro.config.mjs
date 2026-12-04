import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pawsense.net',
  output: 'static',
  server: { port: 4322 },
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  vite: { server: { proxy: { '/api': 'http://127.0.0.1:4323' } } },
});
