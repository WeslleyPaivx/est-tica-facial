import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SITE, jsonLd, perguntas, robots, sitemap, tabela } from './seo.js';

// Uma seção por arquivo: <!-- @secao hero --> no index.html vira o conteúdo de src/sections/hero.html
// (vale dentro das próprias seções: o hero inclui o app).
const MARCA = /<!--\s*@secao\s+([\w-]+)\s*-->/g;
const inclui = html =>
  html.replace(MARCA, (_, nome) => inclui(readFileSync(resolve(import.meta.dirname, `src/sections/${nome}.html`), 'utf8')));

// SEO: marcadores trocados pelo HTML gerado de src/dados.js (seo.js)
const seo = html =>
  html
    .replaceAll('%SITE%', SITE)
    .replace('<!-- @seo json-ld -->', jsonLd())
    .replace('<!-- @seo tabela -->', tabela())
    .replace('<!-- @seo perguntas -->', perguntas());

const secoes = () => ({
  name: 'secoes',
  transformIndexHtml: { order: 'pre', handler: html => seo(inclui(html)) },
  handleHotUpdate({ file, server }) {
    if (file.includes('/src/sections/') && file.endsWith('.html')) server.ws.send({ type: 'full-reload' });
  },
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() });
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots() });
  },
});

export default defineConfig({
  plugins: [secoes()],
  build: { target: 'es2022', assetsInlineLimit: 0 },
});
