// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  build: {
    // Keep the built dist/index.html fully self-contained so it works by double click (file://).
    inlineStylesheets: 'always',
  },
});
