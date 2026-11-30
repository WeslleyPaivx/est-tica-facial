# Impermapel — landing page

Projeto separado do CRM Zaniva da raiz: as regras do `CLAUDE.md` da raiz (design "galeria à luz do dia", Supabase,
multi-tenant) **não** valem aqui. Esta é a landing page de um cliente, feita a partir da template Prado (Profitize).

- Vite sem framework, HTML/CSS/JS puros, rolagem suave com Lenis. Sem GSAP, sem WebGL: o site precisa ser leve no celular.
- Uma seção por arquivo em `src/sections/` (o `vite.config.js` troca `<!-- @secao nome -->` pelo HTML).
- **Dados da empresa e catálogo: só em `src/dados.js`.** Gramaturas, medidas e aplicações ainda estão `[preencher]`.
- Pedido: nada vai a servidor. `src/pedido.js` monta a mensagem e o site abre o WhatsApp (ou o e-mail). Texto de quem
  preenche entra no DOM só por `textContent`.
- O hero (`src/motion/hero.js`) posiciona as colinas para a crista passar logo abaixo de `[data-crista]` na ficha.
  Se trocar `public/img/hero-colinas*.webp`, regere `src/motion/crista.json` com o `camadas.py` do pacote Prado.
- A pasta `arquivos/` é o pacote comprado (não versionado, licença não permite publicar). Baixe de novo pelo MCP da
  Profitize (`abrir_meu_item` slug `prado`) se precisar.
- Conferir: `npm test`, `npm run build`, prints em 390 × 844 e 1456 × 840.
