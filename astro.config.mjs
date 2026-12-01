import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://myblogs.vhug.workers.dev',
  output: 'static',
  compressHTML: true,
  markdown: {
    shikiConfig: {
      theme: 'one-dark-pro',
      wrap: true,
    },
  },
});
