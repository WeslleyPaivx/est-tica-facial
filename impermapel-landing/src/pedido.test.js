import { test } from 'node:test';
import assert from 'node:assert/strict';
import { erroQuantidade, errosContato, linhaItem, linkWhatsApp, mensagem } from './pedido.js';
import { FORMATOS, PRODUTOS, SERVICOS } from './dados.js';

const resma = FORMATOS.find(f => f.id === 'resma');
const bobina = FORMATOS.find(f => f.id === 'bobina');
const manteiga = PRODUTOS.find(p => p.id === 'manteiga');
const kraft = PRODUTOS.find(p => p.id === 'kraft');
const contato = { nome: 'Ana', empresa: 'Gráfica X', cidade: 'Curitiba/PR', telefone: '(41) 99999-0000' };

test('pedido mínimo pelo formato', () => {
  assert.equal(erroQuantidade(bobina, 999), 'Pedido mínimo: 1.000 kg.');
  assert.equal(erroQuantidade(bobina, 1000), null);
  assert.equal(erroQuantidade(resma, 99), 'Pedido mínimo: 100 pacotes (1 palete).');
  assert.equal(erroQuantidade(resma, ''), 'Informe a quantidade.');
});

test('linhas de papel e de serviço', () => {
  assert.equal(
    linhaItem({ produto: manteiga, gramatura: 40, formato: resma, medida: '50 × 70 cm (400 folhas)', qtd: 100 }),
    '• Papel manteiga · 40 g/m² · Resma 50 × 70 cm (400 folhas) · 100 pacotes',
  );
  assert.equal(linhaItem({ produto: kraft, gramatura: null, formato: bobina, medida: null, qtd: 2000 }), '• Papel kraft · gramatura a definir · Bobina · 2.000 kg');
  assert.equal(linhaItem({ servico: SERVICOS[0] }), '• Serviço: Rebobinamento (detalhes a combinar)');
});

test('contato obrigatório e itens ou observação', () => {
  assert.deepEqual(errosContato(contato, true), {});
  assert.ok(errosContato(contato, false).mensagem);
  assert.ok(errosContato({ ...contato, telefone: '1234' }, true).telefone);
  assert.ok(errosContato({ ...contato, cnpj: '123' }, true).cnpj);
});

test('mensagem e link do WhatsApp', () => {
  const txt = mensagem([{ produto: manteiga, gramatura: 35, formato: bobina, medida: null, qtd: 2000 }], contato);
  assert.match(txt, /Papel manteiga · 35 g\/m² · Bobina · 2\.000 kg/);
  assert.match(txt, /Empresa: Gráfica X/);
  const url = linkWhatsApp('55 (11) 91428-3589', txt);
  assert.ok(url.startsWith('https://wa.me/5511914283589?text='));
  assert.equal(decodeURIComponent(url.split('text=')[1]), txt);
});
