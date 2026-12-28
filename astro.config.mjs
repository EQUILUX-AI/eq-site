// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Canonical origin (equilux-ai.com 308-redirects here). Used for absolute URLs in meta/JSON-LD.
  site: 'https://www.equilux-ai.com',
  // Pages are prerendered; only /keystatic and /api/keystatic run as functions.
  output: 'static',
  integrations: [
    react(),
    markdoc(),
    keystatic(),
    sitemap({
      // Leave out app deep-link pages (noindex), the editor, and the old-URL redirects.
      filter: (page) =>
        !/^\/(app|keystatic|privacy-policy|terms-conditions)(\/|$)/.test(new URL(page).pathname),
      // Match the canonical URLs and internal links, which have no trailing slash.
      serialize: (item) => {
        const url = new URL(item.url);
        url.pathname = url.pathname.replace(/(.)\/$/, '$1');
        return { ...item, url: url.href };
      },
    }),
  ],
  adapter: vercel(),
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Sora',
      cssVariable: '--font-sora',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/Sora-Regular.ttf'] },
          { weight: 500, style: 'normal', src: ['./src/assets/fonts/Sora-Medium.ttf'] },
          { weight: 600, style: 'normal', src: ['./src/assets/fonts/Sora-SemiBold.ttf'] },
          { weight: 700, style: 'normal', src: ['./src/assets/fonts/Sora-Bold.ttf'] }
        ]
      }
    }
  ]
});
