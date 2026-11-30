# Impermapel — landing page

Landing page da Impermapel (papel impermeável em resmas e bobinas), com um catálogo, uma lista de orçamento e um
formulário que envia o pedido pronto pelo WhatsApp ou por e-mail.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # regras do pedido (mínimo, validação, mensagem)
npm run build    # gera dist/, que sobe em qualquer hospedagem estática (Vercel, Netlify, Hostinger)
```

## O que editar

| o quê | onde |
|---|---|
| Papéis, gramaturas, medidas, aplicações, pedido mínimo | `src/dados.js` (`PRODUTOS`) |
| Telefones, e-mails, endereço, CNPJ | `src/dados.js` (`EMPRESA`) e o rodapé em `src/sections/fecho.html` |
| Número que recebe os pedidos | `WHATSAPP_PEDIDOS` em `src/dados.js` (e os links `wa.me` nos HTML) |
| Textos das seções | `src/sections/*.html` |
| Cores | `src/styles/tokens.css` |

## Pendências

- Gramaturas, medidas e aplicações de cada papel (`[preencher]` no catálogo).
- Fotos reais (produtos e fábrica). Hoje o topo usa a paisagem da template Prado.
- Domínio, para preencher `og:url` e `canonical` no `index.html`.

## SEO

- `seo.js` gera no build, a partir de `src/dados.js`: dados estruturados (LocalBusiness com o catálogo, WebSite e
  FAQPage), a tabela de especificações e as perguntas frequentes em HTML estático, `sitemap.xml` e `robots.txt`.
- O endereço público fica em `SITE` (`seo.js`) ou na variável `SITE_URL` da Vercel. **Quando o domínio chegar:**
  1. aponte o domínio para o projeto `impermapel` na Vercel;
  2. troque `SITE` (ou defina `SITE_URL=https://www.seudominio.com.br`) e publique de novo: canonical, Open Graph,
     sitemap e JSON-LD passam a usar o domínio;
  3. cadastre o domínio no Google Search Console e no Google Business Profile e envie o `sitemap.xml`.
- Palavras-chave principais (OpenSEO, Brasil): papel manteiga (27,1 mil/mês), papel seda (18,1 mil), fábrica de papel
  (2,4 mil), papel manilha (1,9 mil), papel kraft bobina (1 mil), papel glassine (880), papel para panetone (170).
