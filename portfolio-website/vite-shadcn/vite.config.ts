/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { optimizeDeps } from './optimize-deps.ts';

// https://vite.dev/config/
import path from 'node:path';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
const dirname = import.meta.dirname;

// Mirrors the vercel.json rewrite so `vite preview` serves the prerendered CV
// (dist/cv/index.html) at /cv, exactly as production does.
const serveCvPrerender = {
  name: 'serve-cv-prerender',
  configurePreviewServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: unknown, next: () => void) => void) => void } }) {
    server.middlewares.use((req, _res, next) => {
      if (req.url && /^\/cv(\?.*)?$/.test(req.url)) req.url = '/cv/index.html';
      next();
    });
  },
};

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  optimizeDeps,
  resolve: { alias: { '@': path.resolve(dirname, 'src') } },
  plugins: [react(), tailwindcss(), serveCvPrerender],
  test: {
    projects: [{
      extends: true,
      plugins: [
      // The plugin will run tests for the stories defined in your Storybook config
      // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
      storybookTest({
        configDir: path.join(dirname, '.storybook')
      })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: playwright({}),
          instances: [{
            browser: 'chromium'
          }]
        }
      }
    }]
  }
});
