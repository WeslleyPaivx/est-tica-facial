# Impermapel — landing page

Projeto separado do CRM Zaniva da raiz: as regras do `CLAUDE.md` da raiz (design "galeria à luz do dia", Supabase,
multi-tenant) **não** valem aqui. Esta é a landing page de um cliente, feita a partir da template Prado (Profitize).

- Vite sem framework, HTML/CSS/JS puros, rolagem suave com Lenis. Sem GSAP, sem WebGL: o site precisa ser leve no celular.
- Uma seção por arquivo em `src/sections/` (o `vite.config.js` troca `<!-- @secao nome -->` pelo HTML).
- **Dados da empresa e catálogo: só em `src/dados.js`.** Gramaturas, medidas e aplicações ainda estão `[preencher]`.
- Pedido: nada vai a servidor. `src/pedido.js` monta a mensagem e o site abre o WhatsApp (ou o e-mail). Texto de quem
  preenche entra no DOM só por `textContent`.
- O topo é um vídeo em loop de gotas d’água sobre papel manteiga (o papel é resistente à água, não impermeável: não prometer que "não molha") (`public/img/agua*.mp4`, gerado no Magnific), com
  `agua*.webp` como imagem parada. Os vídeos só baixam depois do `load` e só rodam na tela (`main.js`).
- A pasta `arquivos/` é o pacote comprado (não versionado, licença não permite publicar). Baixe de novo pelo MCP da
  Profitize (`abrir_meu_item` slug `prado`) se precisar.
- SEO no build: `seo.js` (JSON-LD, tabela, perguntas, sitemap, robots) a partir de `src/dados.js`; endereço em `SITE`.
- Conferir: `npm test`, `npm run build`, prints em 390 × 844 e 1456 × 840, Lighthouse mobile.
