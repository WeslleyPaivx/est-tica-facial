// Tudo o que a página mostra sobre a empresa e o catálogo sai daqui. Para mudar um papel, uma gramatura ou um
// telefone, edite só este arquivo.

export const EMPRESA = {
  nome: 'Impermapel',
  razao: 'IMPERMAPEL INDÚSTRIA E COMÉRCIO DE PAPÉIS LTDA',
  cnpj: '51.483.348/0001-18',
  endereco: 'Rua Vitória, 220 – Jardim Santa Marta',
  cidade: 'Santana de Parnaíba – SP',
  cep: '06529-200',
  telefones: ['(11) 91428-3589', '(11) 95602-1819'],
  emails: ['comercial@impermapel.com.br', 'contato@impermapel.com.br'],
  prazo: 'Sob consulta, em média 15 dias após a confirmação do pedido',
  atendimento: 'Todo o Brasil',
};

// número que recebe os pedidos montados no site (DDI + DDD + número, só dígitos)
// TESTE: número provisório para receber os pedidos. Antes do lançamento, volte para '5511914283589' (e os data-whats nos HTML).
export const WHATSAPP_PEDIDOS = '5511915722244';
export const EMAIL_PEDIDOS = EMPRESA.emails[0];

/** Como o papel sai da fábrica. A quantidade e o pedido mínimo são na unidade do formato. */
export const FORMATOS = [
  {
    id: 'resma',
    nome: 'Resma',
    unidade: 'pacotes',
    minimo: 100,
    minimoTexto: '100 pacotes (1 palete)',
    medidas: ['50 × 70 cm (400 folhas)', '25 × 35 cm', '70 × 100 cm', 'Outro formato (sob consulta)'],
  },
  { id: 'bobina', nome: 'Bobina', unidade: 'kg', minimo: 1000, minimoTexto: '1.000 kg', medidas: [] },
];

/**
 * Catálogo. Cada papel vira um card no site e uma aba na ficha do topo.
 * - gramaturas: números em g/m². Vazio = "sob consulta" e o pedido sai com a gramatura a definir.
 * - tambem: outros nomes pelos quais o cliente conhece o papel (opcional).
 */
export const PRODUTOS = [
  { id: 'manteiga', nome: 'Papel manteiga', curto: 'Manteiga', tambem: 'Também chamado de manilha, glassine ou manteca', gramaturas: [35, 40, 60] },
  { id: 'seda', nome: 'Papel seda', curto: 'Seda', gramaturas: [18, 20, 25] },
  { id: 'kraft', nome: 'Papel kraft', curto: 'Kraft', gramaturas: [] },
  { id: 'panetone', nome: 'Papel para panetone', curto: 'Panetone', gramaturas: [] },
];

/** Perguntas frequentes: aparecem no site e nos dados estruturados. Só fatos confirmados pela empresa. */
export const FAQ = [
  ['O papel manteiga da Impermapel é impermeável?', 'Não é totalmente impermeável: é um papel resistente à água. Ele passa pela calandra, que fecha a fibra, e o líquido fica na superfície e demora muito mais para infiltrar.'],
  ['Quais gramaturas vocês fabricam?', 'Papel manteiga (também chamado de manilha, glassine ou manteca) em 35, 40 e 60 g/m² e papel seda em 18, 20 e 25 g/m². Papel kraft e papel para panetone: gramatura sob consulta.'],
  ['Quais formatos de papel cortado vocês têm?', 'Resmas em 50 × 70 cm (pacote com 400 folhas), 25 × 35 cm e 70 × 100 cm, além de bobinas. Formatos específicos sob consulta.'],
  ['Qual é o pedido mínimo?', 'Resmas: 100 pacotes, que é 1 palete. Bobinas: 1.000 kg.'],
  ['Qual o prazo de entrega e para onde vocês entregam?', 'Atendemos todo o Brasil. O prazo é sob consulta, em média 15 dias após a confirmação do pedido.'],
  ['Vocês fazem rebobinamento e calandragem de papel?', 'Sim, sob consulta. Inclua o serviço no orçamento e o comercial combina os detalhes com você.'],
  ['Como faço um pedido?', 'Escolha o papel no catálogo, monte a lista na ficha técnica do topo da página, preencha os dados da empresa e envie pelo WhatsApp ou por e-mail. O comercial responde com preço e prazo.'],
];

export const SERVICOS = [
  {
    id: 'rebobinamento',
    nome: 'Rebobinamento',
    texto: 'Seu papel rebobinado no tamanho de bobina que a sua produção usa. Medidas sob consulta.',
    foto: { src: '/img/rebobinamento-640.webp', srcset: '/img/rebobinamento-640.webp 640w, /img/rebobinamento.webp 936w', alt: 'Bobina de papel branco sendo rebobinada na fábrica da Impermapel' },
  },
  {
    id: 'calandragem',
    nome: 'Calandragem de papel',
    texto: 'Calandramos o seu papel para deixar a superfície mais lisa e fechada. Sob consulta.',
    foto: { src: '/img/calandragem.webp', alt: 'Cilindros da calandra da Impermapel' },
  },
];
