// A ficha do topo, os cards do catálogo e dos serviços, a lista de orçamento e o formulário.
// Texto vindo de quem preenche só entra no DOM por textContent (nunca innerHTML).
import { FORMATOS, PRODUTOS, SERVICOS, WHATSAPP_PEDIDOS, EMAIL_PEDIDOS } from './dados.js';
import { erroQuantidade, errosContato, linhaItem, linkEmail, linkWhatsApp, mensagem } from './pedido.js';

const itens = [];
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];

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

/** chips de escolha única; chama escolhe(valor) no clique e já marca o primeiro */
function chips(caixa, opcoes, rotuloDe, escolhe) {
  caixa.replaceChildren(
    ...opcoes.map((o, i) => {
      const b = el('button', { type: 'button', class: 'chip', 'aria-pressed': String(i === 0) }, rotuloDe(o));
      b.addEventListener('click', () => {
        $$('.chip', caixa).forEach(c => c.setAttribute('aria-pressed', String(c === b)));
        escolhe(o);
      });
      return b;
    }),
  );
  escolhe(opcoes[0]);
}

/** os controles do pedido (gramatura, formato, medida, quantidade), iguais na ficha do topo e nos cards */
function controles() {
  return [
    el('span', { class: 'rotulo' }, 'Gramatura'),
    el('div', { class: 'chips', 'data-f': 'gramaturas' }),
    el('span', { class: 'rotulo rotulo--entre' }, 'Formato'),
    el('div', { class: 'chips', 'data-f': 'formatos' }),
    el('div', { 'data-medidas': '' }, el('span', { class: 'rotulo rotulo--entre' }, 'Medida'), el('div', { class: 'chips', 'data-f': 'medidas' })),
    el('div', { class: 'qtd' },
      el('label', { class: 'qtd__campo' },
        el('span', { class: 'rotulo' }, 'Quantidade'),
        el('span', { class: 'qtd__caixa' }, el('input', { type: 'number', inputmode: 'numeric', step: '1', 'data-qtd': '' }), el('span', { 'data-f': 'unidade' })),
      ),
      el('button', { type: 'button', class: 'btn btn--escuro qtd__add', 'data-add': '' }, icone('mais'), 'Adicionar ao orçamento'),
    ),
    el('p', { class: 'aviso', 'data-aviso': '', 'aria-live': 'polite' }),
  ];
}

/** liga os controles dentro de raiz para o produto dado */
function montaControle(raiz, produto) {
  const qtd = $('[data-qtd]', raiz);
  const aviso = $('[data-aviso]', raiz);
  const minimo = $('[data-f="minimo"]', raiz);
  let gramatura = null, formato = null, medida = null;
  aviso.textContent = '';
  aviso.classList.remove('is-erro');

  if (produto.gramaturas.length) chips($('[data-f="gramaturas"]', raiz), produto.gramaturas, g => `${g} g/m²`, g => { gramatura = g; });
  else $('[data-f="gramaturas"]', raiz).replaceChildren(el('span', { class: 'chip chip--vazio' }, 'Sob consulta'));

  chips($('[data-f="formatos"]', raiz), FORMATOS, f => f.nome, f => {
    formato = f;
    qtd.value = f.minimo;
    qtd.min = f.minimo;
    $('[data-f="unidade"]', raiz).textContent = f.unidade;
    if (minimo) minimo.textContent = f.minimoTexto;
    $('[data-medidas]', raiz).hidden = !f.medidas.length;
    medida = null;
    if (f.medidas.length) chips($('[data-f="medidas"]', raiz), f.medidas, m => m, m => { medida = m; });
  });

  $('[data-add]', raiz).onclick = () => {
    const erro = erroQuantidade(formato, qtd.value);
    if (erro) {
      aviso.textContent = erro;
      aviso.classList.add('is-erro');
      treme(qtd.closest('.qtd__caixa'));
      return;
    }
    adiciona({ produto, gramatura, formato, medida, qtd: Number(qtd.value) });
    aviso.classList.remove('is-erro');
    aviso.replaceChildren('Adicionado ao orçamento. ', el('a', { href: '#pedido' }, 'Ver orçamento'));
  };
}

const resumoGramaturas = p => (p.gramaturas.length ? `${p.gramaturas.join(' · ')} g/m²` : 'Gramatura sob consulta');

function ficha() {
  const raiz = $('[data-ficha]');
  if (!raiz) return;
  const abas = $('[data-abas]', raiz);
  const corpo = $('[data-pedido]', raiz);
  $('[data-controles]', corpo).replaceChildren(...controles());
  const mostra = p => {
    $('[data-f="tambem"]', corpo).textContent = p.tambem ?? resumoGramaturas(p);
    $('[data-f="nome"]', corpo).textContent = p.nome;
    $$('button', abas).forEach(b => b.setAttribute('aria-selected', String(b.dataset.id === p.id)));
    montaControle(corpo, p);
  };
  abas.replaceChildren(
    ...PRODUTOS.map(p => {
      const b = el('button', { type: 'button', role: 'tab', 'data-id': p.id }, p.curto, el('small', {}, p.gramaturas.length ? `${p.gramaturas.join(' · ')} g` : 'sob consulta'));
      b.addEventListener('click', () => mostra(p));
      return b;
    }),
  );
  mostra(PRODUTOS[0]);
}

function catalogo() {
  const grade = $('[data-catalogo]');
  if (!grade) return;
  const spec = (rotulo, valor) => el('div', {}, el('dt', {}, rotulo), el('dd', {}, valor));
  for (const p of PRODUTOS) {
    const card = el(
      'article',
      { class: 'produto entra', id: `produto-${p.id}` },
      el('span', { class: 'produto__formato' }, resumoGramaturas(p)),
      el('h3', { class: 'produto__nome' }, p.nome),
      ...(p.tambem ? [el('p', { class: 'produto__tambem' }, p.tambem)] : []),
      el('dl', { class: 'produto__specs' },
        spec('Formatos', 'Resma ou bobina'),
        spec('Pedido mínimo', el('span', { 'data-f': 'minimo' })),
        spec('Prazo médio', '15 dias após a confirmação'),
      ),
      ...controles(),
    );
    grade.append(card);
    montaControle(card, p);
  }
}

function servicos() {
  const caixa = $('[data-servicos]');
  if (!caixa) return;
  for (const s of SERVICOS) {
    const aviso = el('p', { class: 'aviso', 'aria-live': 'polite' });
    const botao = el('button', { type: 'button', class: 'btn btn--claro' }, icone('mais'), 'Incluir no orçamento');
    botao.addEventListener('click', () => {
      adiciona({ servico: s });
      aviso.replaceChildren('Incluído no orçamento. ', el('a', { href: '#pedido' }, 'Ver orçamento'));
    });
    const foto = s.foto
      ? [el('img', { class: 'servico__foto', src: s.foto.src, ...(s.foto.srcset ? { srcset: s.foto.srcset, sizes: '(max-width: 900px) 100vw, 50vw' } : {}), alt: s.foto.alt, loading: 'lazy', decoding: 'async', width: '640', height: '480' })]
      : [];
    caixa.append(el('article', { class: 'servico entra' }, ...foto, el('h4', {}, s.nome), el('p', {}, s.texto), botao, aviso));
  }
}

// o mesmo papel (gramatura, formato e medida iguais) soma na linha que já existe; serviço entra uma vez
const chave = i => (i.servico ? `s:${i.servico.id}` : `${i.produto.id}|${i.gramatura}|${i.formato.id}|${i.medida}`);
function adiciona(item) {
  const igual = itens.find(i => chave(i) === chave(item));
  if (igual) { if (!item.servico) igual.qtd += item.qtd; }
  else itens.push(item);
  desenhaLista();
}

function desenhaLista() {
  const lista = $('[data-lista]');
  lista.replaceChildren(
    ...itens.map((it, i) => {
      const nome = it.servico ? it.servico.nome : it.produto.nome;
      const tirar = el('button', { type: 'button', 'aria-label': `Tirar ${nome} do orçamento` }, icone('x'));
      tirar.addEventListener('click', () => { itens.splice(i, 1); desenhaLista(); });
      // o detalhe é a linha da mensagem sem o nome do item
      const detalhe = it.servico ? 'Serviço · detalhes a combinar' : linhaItem(it).replace(`• ${nome} · `, '');
      return el('li', {}, el('span', {}, nome, el('small', { class: 'num' }, detalhe)), tirar);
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
  servicos();
  formulario();
  desenhaLista();
}
