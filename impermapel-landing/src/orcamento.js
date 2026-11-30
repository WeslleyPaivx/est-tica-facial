// A ficha do topo, os cards do catálogo, a lista de orçamento e o formulário.
// Texto vindo de quem preenche só entra no DOM por textContent (nunca innerHTML).
import { PRODUTOS, WHATSAPP_PEDIDOS, EMAIL_PEDIDOS } from './dados.js';
import { erroQuantidade, errosContato, linkEmail, linkWhatsApp, mensagem } from './pedido.js';

const itens = [];
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];
const n = v => Number(v).toLocaleString('pt-BR');

function el(tag, attrs = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...filhos);
  return e;
}
const icone = id => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('class', 'ico');
  s.innerHTML = `<use href="#i-${id}"/>`;
  return s;
};
const treme = alvo => { alvo.classList.remove('treme'); void alvo.offsetWidth; alvo.classList.add('treme'); };

/** liga chips de gramatura, quantidade e "Adicionar" dentro de raiz para o produto dado */
function montaControle(raiz, produto) {
  const chips = $('[data-f="gramaturas"]', raiz);
  const qtd = $('[data-qtd]', raiz);
  const aviso = $('[data-aviso]', raiz);
  let gramatura = null;

  chips.replaceChildren(
    ...(produto.gramaturas.length
      ? produto.gramaturas.map((g, i) => {
          const b = el('button', { type: 'button', class: 'chip', 'aria-pressed': String(i === 0) }, `${g} g/m²`);
          b.addEventListener('click', () => {
            gramatura = g;
            $$('.chip', chips).forEach(c => c.setAttribute('aria-pressed', String(c === b)));
          });
          return b;
        })
      : [el('span', { class: 'chip chip--vazio' }, '[preencher] g/m²')]),
  );
  gramatura = produto.gramaturas[0] ?? null;
  qtd.value = produto.minimo;
  qtd.min = produto.minimo;
  $('[data-f="unidade"]', raiz).textContent = produto.unidade;
  aviso.textContent = '';
  aviso.classList.remove('is-erro');

  $('[data-add]', raiz).onclick = () => {
    const erro = erroQuantidade(produto, qtd.value);
    if (erro) {
      aviso.textContent = erro;
      aviso.classList.add('is-erro');
      treme(qtd.closest('.qtd__caixa'));
      return;
    }
    adiciona({ produto, gramatura, qtd: Number(qtd.value) });
    aviso.classList.remove('is-erro');
    aviso.replaceChildren('Adicionado ao orçamento. ', el('a', { href: '#pedido' }, 'Ver orçamento'));
  };
}

function ficha() {
  const raiz = $('[data-ficha]');
  if (!raiz) return;
  const abas = $('[data-abas]', raiz);
  const corpo = $('[data-pedido]', raiz);
  const mostra = p => {
    $('[data-f="formato"]', corpo).textContent = p.formato;
    $('[data-f="nome"]', corpo).textContent = p.nome;
    $('[data-f="minimo"]', corpo).textContent = p.minimoTexto;
    $$('button', abas).forEach(b => b.setAttribute('aria-selected', String(b.dataset.id === p.id)));
    montaControle(corpo, p);
  };
  abas.replaceChildren(
    ...PRODUTOS.map(p => {
      const b = el('button', { type: 'button', role: 'tab', 'data-id': p.id }, p.formato, el('small', {}, `mín. ${p.minimoTexto.split(' (')[0]}`));
      b.addEventListener('click', () => mostra(p));
      return b;
    }),
  );
  mostra(PRODUTOS[0]);
}

function catalogo() {
  const grade = $('[data-catalogo]');
  if (!grade) return;
  for (const p of PRODUTOS) {
    const spec = (rotulo, valor) => el('div', {}, el('dt', {}, rotulo), el('dd', {}, valor));
    const card = el(
      'article',
      { class: 'produto entra', id: `produto-${p.id}` },
      el('span', { class: 'produto__formato' }, p.formato),
      el('h3', { class: 'produto__nome' }, p.nome),
      el('span', { class: 'rotulo' }, 'Gramatura'),
      el('div', { class: 'chips', 'data-f': 'gramaturas' }),
      el('dl', { class: 'produto__specs' },
        spec('Medidas', p.medidas),
        spec('Aplicações', p.usos),
        spec('Pedido mínimo', p.minimoTexto),
        spec('Prazo médio', '15 dias após a confirmação'),
      ),
      el('div', { class: 'qtd' },
        el('label', { class: 'qtd__campo' },
          el('span', { class: 'rotulo' }, `Quantidade (${p.unidade})`),
          el('span', { class: 'qtd__caixa' }, el('input', { type: 'number', inputmode: 'numeric', step: '1', 'data-qtd': '' }), el('span', { 'data-f': 'unidade' })),
        ),
        el('button', { type: 'button', class: 'btn btn--escuro qtd__add', 'data-add': '' }, icone('mais'), 'Adicionar ao orçamento'),
      ),
      el('p', { class: 'aviso', 'data-aviso': '', 'aria-live': 'polite' }),
    );
    grade.append(card);
    montaControle(card, p);
  }
}

function adiciona(item) {
  // o mesmo papel na mesma gramatura soma na linha que já existe
  const igual = itens.find(i => i.produto.id === item.produto.id && i.gramatura === item.gramatura);
  if (igual) igual.qtd += item.qtd;
  else itens.push(item);
  desenhaLista();
}

function desenhaLista() {
  const lista = $('[data-lista]');
  lista.replaceChildren(
    ...itens.map((it, i) => {
      const tirar = el('button', { type: 'button', 'aria-label': `Tirar ${it.produto.nome} do orçamento` }, icone('x'));
      tirar.addEventListener('click', () => { itens.splice(i, 1); desenhaLista(); });
      return el('li', {},
        el('span', {}, it.produto.nome, el('small', { class: 'num' }, `${it.gramatura ? `${it.gramatura} g/m²` : 'Gramatura a definir'} · ${n(it.qtd)} ${it.produto.unidade}`)),
        tirar,
      );
    }),
  );
  $('[data-vazia]').hidden = itens.length > 0;
  $('[data-conta-lista]').textContent = itens.length;
  $$('[data-conta]').forEach(c => { c.textContent = itens.length; c.hidden = !itens.length; });
}

function formulario() {
  const form = $('[data-form]');
  if (!form) return;
  const aviso = $('[data-form-aviso]', form);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const via = e.submitter?.dataset.via ?? 'whats';
    const dados = Object.fromEntries(new FormData(form));
    const erros = errosContato(dados, itens.length > 0);

    $$('.campo', form).forEach(c => {
      c.classList.remove('is-erro');
      $('.campo__erro', c)?.remove();
    });
    for (const [nome, msg] of Object.entries(erros)) {
      const campo = form.elements[nome].closest('.campo');
      campo.classList.add('is-erro');
      campo.append(el('span', { class: 'campo__erro' }, msg));
    }
    if (Object.keys(erros).length) {
      aviso.textContent = 'Confira os campos marcados.';
      aviso.classList.add('is-erro');
      form.elements[Object.keys(erros)[0]].focus();
      return;
    }

    const texto = mensagem(itens, dados);
    aviso.classList.remove('is-erro');
    if (via === 'email') {
      location.href = linkEmail(EMAIL_PEDIDOS, `Orçamento – ${dados.empresa.trim()}`, texto);
      aviso.textContent = 'Abrimos o seu e-mail com o pedido pronto. É só enviar.';
      return;
    }
    const url = linkWhatsApp(WHATSAPP_PEDIDOS, texto);
    window.open(url, '_blank', 'noopener');
    aviso.replaceChildren('Abrimos o WhatsApp com o seu pedido. Não abriu? ', el('a', { href: url, target: '_blank', rel: 'noopener' }, 'Toque aqui'), '.');
  });
}

export function orcamento() {
  ficha();
  catalogo();
  formulario();
  desenhaLista();
}
