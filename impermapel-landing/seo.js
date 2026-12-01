// SEO gerado no build a partir de src/dados.js: dados estruturados (JSON-LD), os cards do catálogo e as
// perguntas frequentes em HTML estático (o Google lê sem rodar JS), sitemap.xml e robots.txt.
import { EMPRESA, FAQ, FORMATOS, PRODUTOS, SERVICOS } from './src/dados.js';

// Endereço público do site. Quando o domínio chegar, troque aqui (ou defina SITE_URL no ambiente da Vercel).
export const SITE = (process.env.SITE_URL || 'https://impermapel.vercel.app').replace(/\/$/, '');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const gram = p => (p.gramaturas.length ? `${p.gramaturas.join(', ')} g/m²` : 'Sob consulta');
const resma = FORMATOS.find(f => f.id === 'resma');

export function jsonLd() {
  const org = `${SITE}/#empresa`;
  const grafo = [
    {
      '@type': 'LocalBusiness',
      '@id': org,
      name: EMPRESA.nome,
      legalName: EMPRESA.razao,
      description: 'Indústria e comércio de papéis: papel manteiga, seda, kraft e papel para panetone em resmas e bobinas, rebobinamento e calandragem.',
      url: `${SITE}/`,
      logo: `${SITE}/apple-touch-icon.png`,
      image: `${SITE}/img/fabrica.webp`,
      taxID: EMPRESA.cnpj,
      email: EMPRESA.emails[0],
      telephone: EMPRESA.telefones.map(t => `+55 ${t}`),
      areaServed: { '@type': 'Country', name: 'Brasil' },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua Vitória, 220 – Jardim Santa Marta',
        addressLocality: 'Santana de Parnaíba',
        addressRegion: 'SP',
        postalCode: EMPRESA.cep,
        addressCountry: 'BR',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Catálogo de papéis e serviços',
        itemListElement: [
          ...PRODUTOS.map(p => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Product',
              name: p.nome,
              ...(p.tambem ? { alternateName: p.tambem.replace('Também chamado de ', '').split(/, | ou /) } : {}),
              description: `${p.nome} em resma (${resma.medidas.slice(0, 3).join(', ')}) ou bobina. Gramatura: ${gram(p)}.`,
              brand: { '@type': 'Brand', name: EMPRESA.nome },
              additionalProperty: [{ '@type': 'PropertyValue', name: 'Gramatura', value: gram(p) }],
            },
          })),
          ...SERVICOS.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.nome, description: s.texto } })),
        ],
      },
    },
    { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: EMPRESA.nome, inLanguage: 'pt-BR', publisher: { '@id': org } },
    {
      '@type': 'FAQPage',
      '@id': `${SITE}/#perguntas`,
      mainEntity: FAQ.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })),
    },
  ];
  // "<" escapado para nada no JSON fechar a tag <script> antes da hora
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replace(/</g, '\\u003c')}</script>`;
}

// cards do catálogo em HTML estático (o Google lê sem JS); "Montar pedido" abre o papel na ficha do topo
export const cards = () =>
  PRODUTOS.map(p => `<article class="produto entra" id="produto-${p.id}">
  <h3 class="produto__nome">${esc(p.nome)}</h3>
  ${p.tambem ? `<p class="produto__tambem">${esc(p.tambem)}</p>` : ''}
  <p class="rotulo">Gramaturas</p>
  <ul class="chips">${p.gramaturas.length ? p.gramaturas.map(g => `<li class="chip chip--info">${g} g/m²</li>`).join('') : '<li class="chip chip--info chip--vazio">Sob consulta</li>'}</ul>
  <p class="rotulo rotulo--entre">Formatos</p>
  <p class="produto__formatos">Resma ou bobina</p>
  <a class="btn btn--escuro produto__montar" href="#ficha" data-montar="${p.id}">Montar pedido <span class="seta"><svg class="ico"><use href="#i-seta"/></svg><svg class="ico"><use href="#i-seta"/></svg></span></a>
</article>`).join('\n') +
  `\n<p class="catalogo__nota">Resmas em ${esc(resma.medidas.slice(0, 3).join(', '))}. Formatos específicos sob consulta.</p>`;

export const perguntas = () =>
  FAQ.map(([q, r]) => `<details class="pergunta entra"><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('\n');

export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>
</urlset>
`;

export const robots = () => `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;
