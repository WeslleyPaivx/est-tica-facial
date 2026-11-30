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
import { hero } from './motion/hero.js';
import { entradas } from './motion/entradas.js';
import { rolagem } from './motion/rolagem.js';

// a ficha precisa estar montada antes do hero medir onde a crista passa
orcamento();
hero();
entradas();

// o hero entra quando as imagens dele decodificam (ou em 2,5 s, se a rede estiver lenta)
const heroEl = document.querySelector('[data-hero]');
const imgs = [...heroEl.querySelectorAll('img')].map(i => i.decode().catch(() => {}));
Promise.race([Promise.all([...imgs, document.fonts.ready]), new Promise(r => setTimeout(r, 2500))])
  .then(() => heroEl.classList.add('is-pronto'));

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

// o vídeo da calandra só baixa e roda enquanto está na tela; com movimento reduzido ou economia de dados, fica o pôster
const video = document.querySelector('[data-video]');
if (video && !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  new IntersectionObserver(([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()), { rootMargin: '200px 0px' }).observe(video);
}

document.querySelector('[data-ano]').textContent = new Date().getFullYear();
