import { test } from 'node:test';
import assert from 'node:assert/strict';
import { erroQuantidade, errosContato, linkWhatsApp, mensagem } from './pedido.js';
import { PRODUTOS } from './dados.js';

const bobina = PRODUTOS.find(p => p.id === 'bobina');
const resma = PRODUTOS.find(p => p.id === 'resma');
const contato = { nome: 'Ana', empresa: 'Gráfica X', cidade: 'Curitiba/PR', telefone: '(41) 99999-0000' };

test('pedido mínimo por produto', () => {
  assert.equal(erroQuantidade(bobina, 999), 'Pedido mínimo: 1.000 kg.');
  assert.equal(erroQuantidade(bobina, 1000), null);
  assert.equal(erroQuantidade(resma, 99), 'Pedido mínimo: 100 pacotes (1 palete).');
  assert.equal(erroQuantidade(resma, ''), 'Informe a quantidade.');
});

test('contato obrigatório e itens ou observação', () => {
  assert.deepEqual(errosContato(contato, true), {});
  assert.ok(errosContato(contato, false).mensagem);
  assert.ok(errosContato({ ...contato, telefone: '1234' }, true).telefone);
  assert.ok(errosContato({ ...contato, cnpj: '123' }, true).cnpj);
});

test('mensagem e link do WhatsApp', () => {
  const txt = mensagem([{ produto: bobina, gramatura: 80, qtd: 2000 }], contato);
  assert.match(txt, /Papel resistente à água em bobina · 80 g\/m² · 2\.000 kg/);
  assert.match(txt, /Empresa: Gráfica X/);
  const url = linkWhatsApp('55 (11) 91428-3589', txt);
  assert.ok(url.startsWith('https://wa.me/5511914283589?text='));
  assert.equal(decodeURIComponent(url.split('text=')[1]), txt);
});
