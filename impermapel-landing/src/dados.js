// Tudo o que a página mostra sobre a empresa e o catálogo sai daqui. Para mudar um papel, uma gramatura ou um
// telefone, edite só este arquivo. O que ainda não foi informado está como '[preencher]'.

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

/**
 * Catálogo. Cada item vira um card no site e uma opção na ficha do topo.
 * - gramaturas: números em g/m², ex. [40, 50, 60]. Vazio = mostra [preencher] e o pedido sai "a definir".
 * - unidade e minimo: a quantidade do pedido e o pedido mínimo, na mesma unidade.
 */
export const PRODUTOS = [
  {
    id: 'resma',
    formato: 'Resma',
    nome: 'Papel resistente à água em resma',
    gramaturas: [],
    medidas: '[preencher]',
    usos: '[preencher]',
    unidade: 'pacotes',
    minimo: 100,
    minimoTexto: '100 pacotes (1 palete)',
  },
  {
    id: 'bobina',
    formato: 'Bobina',
    nome: 'Papel resistente à água em bobina',
    gramaturas: [],
    medidas: '[preencher]',
    usos: '[preencher]',
    unidade: 'kg',
    minimo: 1000,
    minimoTexto: '1.000 kg',
  },
];
