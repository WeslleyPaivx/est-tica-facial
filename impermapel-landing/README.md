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
