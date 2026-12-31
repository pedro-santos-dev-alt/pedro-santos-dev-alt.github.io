const { projects, t } = window.portfolio;
const $ = (id) => document.getElementById(id);
const body = document.body, root = document.documentElement;
const canvas = $('scene'), ticket = $('ticket'), desc = $('desc'), shot = $('shot'), caseUI = $('case'), hero = $('hero');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const wait = (ms) => new Promise((done) => setTimeout(done, motion.matches ? 0 : ms));
let scene = null, mode = 'hero', index = 0, busy = true;

function fill() {
  const project = projects[index];
  $('title').textContent = t(project.title);
  $('rows').replaceChildren(...project.rows.map((row) => Object.assign(document.createElement('li'), { textContent: t(row) })));
  $('summary').textContent = t(project.summary);
  $('count').textContent = `${index + 1} / ${projects.length}`;
  $('code').href = project.url;
  shot.src = project.image;
  layout();
}

// Mede a interface e diz aos shaders onde ficam a pessoa e o ecrã do portátil
function layout() {
  const W = innerWidth, H = innerHeight, small = W <= 820;
  let area;
  if (small) {
    body.style.setProperty('--desc-top', `${ticket.offsetTop + ticket.offsetHeight + 14}px`);
    const top = desc.offsetTop + desc.offsetHeight + 26, bottom = H - 96;
    area = { x: 22, y: top, w: W - 44, h: Math.max(90, bottom - top) };
  } else {
    body.style.setProperty('--unit', Math.min(1.25, W / 1440, H / 760));
    const left = desc.offsetLeft + desc.offsetWidth + W * 0.035, right = ticket.offsetLeft - W * 0.03;
    area = { x: left, y: 92, w: right - left, h: H - 92 - Math.max(110, H * 0.17) };
  }
  // ecrã 16:10 dentro da área livre
  const w = Math.min(area.w, area.h * 1.6), h = w / 1.6;
  const rect = { x: area.x + (area.w - w) / 2, y: area.y + (area.h - h) * (small ? 0.35 : 0.45), w, h };
  Object.assign(shot.style, { left: `${rect.x}px`, top: `${rect.y}px`, width: `${rect.w}px`, height: `${rect.h}px` });
  // fotografia com 1020 × 1500 px; a cabeça fica a 47% da largura
  const height = small ? Math.min(H * 0.74, W * 1.72) : Math.min(H * 0.98, W * 0.86);
  const width = height * 0.68;
  const figure = { x: W / 2 - width * (small ? 0.47 : 0.475), y: H - height + (small ? H * 0.03 : H * 0.055), w: width, h: height };
  scene?.layout(W, H, rect, figure);
}

// O nome é desenhado numa tela com as medidas do título, para os shaders o poderem deformar
function word(W, H) {
  const board = document.createElement('canvas'), scale = Math.min(devicePixelRatio || 1, 1.5);
  board.width = Math.round(W * scale);
  board.height = Math.round(H * scale);
  const ctx = board.getContext('2d');
  ctx.scale(scale, scale);
  for (const span of document.querySelectorAll('.wordmark span')) {
    const style = getComputedStyle(span), size = parseFloat(style.fontSize);
    const top = span.offsetTop + span.offsetParent.offsetTop, height = span.offsetHeight;
    ctx.font = `900 ${size}px "Inter Tight"`;
    const metrics = ctx.measureText('P');
    const ink = metrics.actualBoundingBoxAscent;
    const base = top + (height + ink) / 2;
    const fade = ctx.createLinearGradient(0, base - ink, 0, base);
    fade.addColorStop(0.35, 'rgba(255,255,255,1)');
    fade.addColorStop(1, 'rgba(255,255,255,.62)');
    ctx.fillStyle = fade;
    let x = span.offsetLeft + span.offsetParent.offsetLeft;
    const spacing = parseFloat(style.letterSpacing) || 0, text = span.textContent;
    for (const letter of text) { ctx.fillText(letter, x, base); x += ctx.measureText(letter).width + spacing; }
  }
  return board;
}

function setMode(next) {
  mode = next;
  const open = next === 'case';
  body.classList.toggle('is-case', open);
  root.classList.toggle('is-case-root', open);
  caseUI.inert = !open;
  hero.inert = open;
  $(open ? 'nav-home' : 'nav-work').removeAttribute('aria-current');
  $(open ? 'nav-work' : 'nav-home').setAttribute('aria-current', 'page');
  history.replaceState(null, '', open ? '#projetos' : location.pathname + location.search);
}

async function open() {
  if (busy || mode === 'case') return;
  busy = true;
  body.classList.add('leaving');
  const dive = scene?.dive();
  await wait(1050);
  setMode('case');
  await dive;
  busy = false;
}

async function close() {
  if (busy || mode === 'hero') return;
  busy = true;
  setMode('hero');
  await scene?.back();
  body.classList.remove('leaving');
  if (index) { index = 0; fill(); await scene?.show(0); }
  busy = false;
}

async function step(direction) {
  if (busy || mode !== 'case') return;
  if (index + direction < 0) { close(); return; }
  busy = true;
  index = (index + direction) % projects.length;
  fill();
  await scene?.show(index, direction);
  busy = false;
}

const advance = (direction) => {
  if (mode === 'case') step(direction);
  else if (direction > 0) open();
};

let lock = 0;
addEventListener('wheel', (event) => {
  if (event.ctrlKey) return;
  event.preventDefault();
  if (Date.now() < lock || Math.abs(event.deltaY) < 18) return;
  lock = Date.now() + 900;
  advance(Math.sign(event.deltaY));
}, { passive: false });

let touch = null;
addEventListener('touchstart', (event) => { touch = event.touches.length === 1 ? event.touches[0] : null; }, { passive: true });
addEventListener('touchend', (event) => {
  if (!touch) return;
  const dx = touch.clientX - event.changedTouches[0].clientX, dy = touch.clientY - event.changedTouches[0].clientY;
  touch = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;
  advance(Math.sign(Math.abs(dx) > Math.abs(dy) ? dx : dy));
}, { passive: true });

addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === ' ' && event.target.closest('a, button')) return;
  const direction = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowRight: 1, ArrowUp: -1, PageUp: -1, ArrowLeft: -1 }[event.key];
  if (direction) { event.preventDefault(); advance(direction); }
  if (event.key === 'Escape') close();
});

if (matchMedia('(hover: hover)').matches) {
  addEventListener('pointermove', (event) => scene?.pointer(event.clientX, event.clientY));
}
$('nav-home').addEventListener('click', (event) => { event.preventDefault(); close(); });
$('nav-work').addEventListener('click', (event) => { event.preventDefault(); open(); });
$('enter').addEventListener('click', open);
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));
addEventListener('resize', layout);
document.addEventListener('languagechange:site', fill);
canvas.addEventListener('webglcontextlost', () => { scene = null; root.classList.replace('gl', 'no-gl'); });

fill();
try {
  await document.fonts.load('900 100px "Inter Tight"');
  const { createScene } = await import('./shaders.js');
  scene = await createScene(canvas, { photo: 'images/pedro.webp', light: 'images/pedro-luz.webp', word, shots: projects.map((project) => project.image), reduced: () => motion.matches });
  root.classList.add('gl');
  layout();
} catch (error) {
  console.warn('Shaders indisponíveis, a usar imagens fixas.', error);
  root.classList.add('no-gl');
}
busy = false;
if (location.hash === '#projetos') open();
