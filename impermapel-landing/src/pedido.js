// Regras do pedido, sem DOM: validação e a mensagem que vai para o WhatsApp ou o e-mail.
// Nada é enviado a servidor: o site só monta o texto e abre o app de quem está pedindo.

const n = v => Number(v).toLocaleString('pt-BR');
const digitos = s => String(s ?? '').replace(/\D/g, '');

/** o mínimo é do formato: resma em pacotes, bobina em kg */
export function erroQuantidade(formato, qtd) {
  const q = Number(qtd);
  if (!Number.isFinite(q) || q <= 0) return 'Informe a quantidade.';
  if (q < formato.minimo) return `Pedido mínimo: ${formato.minimoTexto}.`;
  return null;
}

/** item de papel { produto, gramatura, formato, medida, qtd } ou de serviço { servico } */
export const linhaItem = ({ servico, produto, gramatura, formato, medida, qtd }) =>
  servico
    ? `• Serviço: ${servico.nome} (detalhes a combinar)`
    : `• ${produto.nome} · ${gramatura ? `${gramatura} g/m²` : 'gramatura a definir'} · ${formato.nome}${medida ? ` ${medida}` : ''} · ${n(qtd)} ${formato.unidade}`;

/** devolve { campo: mensagem } só com os campos com erro */
export function errosContato(d, temItens) {
  const e = {};
  if (String(d.nome ?? '').trim().length < 2) e.nome = 'Diga seu nome.';
  if (String(d.empresa ?? '').trim().length < 2) e.empresa = 'Diga o nome da empresa.';
  if (String(d.cidade ?? '').trim().length < 2) e.cidade = 'Diga a cidade e o estado da entrega.';
  const tel = digitos(d.telefone);
  if (tel.length < 10 || tel.length > 13) e.telefone = 'Confira o telefone com DDD.';
  if (d.cnpj && digitos(d.cnpj).length !== 14) e.cnpj = 'O CNPJ tem 14 números.';
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = 'Confira o e-mail.';
  if (!temItens && String(d.mensagem ?? '').trim().length < 3) e.mensagem = 'Adicione um item do catálogo ou descreva o pedido aqui.';
  return e;
}

export function mensagem(itens, d) {
  const linhas = ['Olá, Impermapel! Quero um orçamento.', ''];
  if (itens.length) linhas.push('*Itens*', ...itens.map(linhaItem), '');
  linhas.push(
    '*Contato*',
    `Nome: ${d.nome.trim()}`,
    `Empresa: ${d.empresa.trim()}`,
    ...(d.cnpj ? [`CNPJ: ${d.cnpj.trim()}`] : []),
    `Cidade/UF: ${d.cidade.trim()}`,
    `Telefone: ${d.telefone.trim()}`,
    ...(d.email ? [`E-mail: ${d.email.trim()}`] : []),
  );
  if (d.mensagem?.trim()) linhas.push('', '*Observações*', d.mensagem.trim());
  return linhas.join('\n');
}

export const linkWhatsApp = (numero, texto) => `https://wa.me/${digitos(numero)}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
export const linkEmail = (email, assunto, texto) =>
  `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(texto)}`;
