// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { remarkObsidian } from './src/lib/remark-obsidian.mjs';

// A user site (tofulot.github.io), so there is no `base` path.
export default defineConfig({
  site: 'https://tofulot.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  markdown: {
    // unified, not the default processor, so the Obsidian remark plugin runs.
    processor: unified({ remarkPlugins: [remarkObsidian] }),
    shikiConfig: { theme: 'min-light' },
  },
  // Self-hosted from the @fontsource packages at build time (no network needed), Latin subset only. Three families:
  // display (name + section titles), notes (the scribbles), and body.
  fonts: [
    {
      provider: fontProviders.npm({ remote: false }),
      name: 'DM Mono',
      cssVariable: '--font-mono',
      weights: ['400'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
    {
      provider: fontProviders.npm({ remote: false }),
      name: 'Shantell Sans',
      cssVariable: '--font-display',
      weights: ['400', '600', '800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['cursive'],
    },
    {
      provider: fontProviders.npm({ remote: false }),
      name: 'Caveat',
      cssVariable: '--font-note',
      weights: ['700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['cursive'],
    },
    {
      provider: fontProviders.npm({ remote: false }),
      name: 'Instrument Sans',
      cssVariable: '--font-body',
      weights: ['400', '500', '600'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],
});
