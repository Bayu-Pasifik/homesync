import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import home from './src/data/home.json';

const escape = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

/** Replaces %section.key% in index.html with text from the content file. */
const contentInHtml = (): Plugin => ({
  name: 'content-in-html',
  transformIndexHtml: (html) =>
    html.replace(/%(site|ui)\.(\w+)%/g, (match, group: 'site' | 'ui', key: string) => {
      const value = (home[group] as Record<string, unknown>)[key];
      return typeof value === 'string' ? escape(value) : match;
    }),
});

export default defineConfig({
  // Relative paths so the build works from any folder on shared hosting.
  base: './',
  plugins: [react(), contentInHtml()],
  build: {
    // The lazy 3D chunk is mostly three.js, which cannot be split further.
    chunkSizeWarningLimit: 1200,
  },
});
