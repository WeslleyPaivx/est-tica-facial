import '@fontsource-variable/newsreader/wght.css';
import '@fontsource-variable/geist/wght.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/controles.css';
import './sections/nav.css';
import './sections/hero.css';
import './sections/catalogo.css';
import './sections/qualidade.css';
import './sections/como.css';
import './sections/fabrica.css';
import './sections/pedido.css';
import './sections/fecho.css';

import { orcamento } from './orcamento.js';
import { entradas } from './motion/entradas.js';
import { rolagem } from './motion/rolagem.js';

orcamento();
entradas();

// a ficha do topo sobe quando as fontes carregam (ou em 1,5 s, se a rede estiver lenta)
const heroEl = document.querySelector('[data-hero]');
Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]).then(() => heroEl.classList.add('is-pronto'));

// nav: vidro depois de 80 px; some ao descer e volta ao subir. Botão do WhatsApp some sobre o formulário.
const nav = document.querySelector('[data-nav]');
const flutua = document.querySelector('.flutua');
const pedido = document.getElementById('pedido');
let ultimo = scrollY;
rolagem(() => {
  const y = scrollY;
  nav.classList.toggle('is-vidro', y > 80);
  if (Math.abs(y - ultimo) > 6) {
    nav.classList.toggle('is-escondida', y > ultimo && y > 400);
    ultimo = y;
  }
  const r = pedido.getBoundingClientRect();
  flutua.classList.toggle('is-fora', y < 300 || (r.top < innerHeight * 0.8 && r.bottom > innerHeight * 0.2));
  return false;
});

// vídeos (água no topo, calandra) só baixam depois que a página carregou e só rodam enquanto estão na tela;
// com movimento reduzido ou economia de dados, fica a imagem parada
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  addEventListener('load', () => {
    const io = new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())), { rootMargin: '200px 0px' });
    document.querySelectorAll('[data-video]').forEach(v => io.observe(v));
  }, { once: true });
}

document.querySelector('[data-ano]').textContent = new Date().getFullYear();
