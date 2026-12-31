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

// Retângulo livre para o ecrã do portátil, medido a partir da interface
function layout() {
  const W = innerWidth, H = innerHeight, small = W <= 820;
  let rect;
  if (small) {
    body.style.setProperty('--desc-top', `${ticket.offsetTop + ticket.offsetHeight + 14}px`);
    const top = desc.offsetTop + desc.offsetHeight + 26, bottom = H - 90;
    rect = { x: 22, y: top, w: W - 44, h: Math.max(90, bottom - top) };
  } else {
    body.style.setProperty('--unit', Math.min(1.25, W / 1440, H / 760));
    const left = desc.offsetLeft + desc.offsetWidth + W * 0.035, right = ticket.offsetLeft - W * 0.022;
    rect = { x: left, y: 78, w: right - left, h: H * 0.68 };
  }
  Object.assign(shot.style, { left: `${rect.x}px`, top: `${rect.y}px`, width: `${rect.w}px`, height: `${rect.h}px` });
  scene?.layout(W, H, rect);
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
  await wait(1450);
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
  addEventListener('pointermove', (event) => scene?.pointer(event.clientX / innerWidth * 2 - 1, event.clientY / innerHeight * 2 - 1));
}
$('nav-home').addEventListener('click', (event) => { event.preventDefault(); close(); });
$('nav-work').addEventListener('click', (event) => { event.preventDefault(); open(); });
$('enter').addEventListener('click', open);
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));
addEventListener('resize', layout);
document.addEventListener('languagechange:site', fill);
canvas.addEventListener('webglcontextlost', () => { scene = null; root.classList.add('no-gl'); });

fill();
try {
  await document.fonts.load('100px Anton');
  const { createScene } = await import('./assets/scene.js');
  scene = await createScene(canvas, { avatar: 'images/avatar-recorte.webp', shots: projects.map((project) => project.image), reduced: () => motion.matches });
  layout();
} catch (error) {
  console.warn('Cena 3D indisponível, a usar imagens fixas.', error);
  root.classList.add('no-gl');
}
await document.fonts.ready;
layout();
busy = false;
if (location.hash === '#projetos') open();
