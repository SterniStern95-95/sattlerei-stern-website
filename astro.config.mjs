import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const noindex = ['/danke', '/datenschutz', '/404', '/admin'];

/**
 * Strikte Content-Security-Policy ohne 'unsafe-inline' für Skripte:
 * Die kleinen Skripte bleiben im HTML (schneller erster Seitenaufbau),
 * ihre SHA-256-Hashes werden nach dem Build in dist/_headers eingetragen.
 */
const cspHashes = () => ({
  name: 'csp-script-hashes',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const out = fileURLToPath(dir);
      const hashes = new Set();
      for (const f of readdirSync(out).filter((f) => f.endsWith('.html'))) {
        const html = readFileSync(join(out, f), 'utf8');
        for (const m of html.matchAll(/<script(?![^>]*type="application\/ld\+json")(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
          hashes.add(`'sha256-${createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
        }
      }
      const file = join(out, '_headers');
      const headers = readFileSync(file, 'utf8').replace('__SCRIPT_HASHES__', [...hashes].join(' '));
      writeFileSync(file, headers);
      logger.info(`CSP: ${hashes.size} Skript-Hashes eingetragen`);
    },
  },
});

export default defineConfig({
  site: 'https://www.sattlerei-stern.de',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !noindex.some((p) => new URL(page).pathname.replace(/\.html$/, '') === p),
      lastmod: new Date(),
    }),
    cspHashes(),
  ],
});
