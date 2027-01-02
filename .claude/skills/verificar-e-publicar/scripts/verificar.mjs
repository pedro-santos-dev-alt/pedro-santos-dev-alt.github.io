// Verifica o site em Chromium: erros, ficheiros em falta, scroll horizontal, traduções e totais do dashboard.
// Uso, na raiz do repositório: node .claude/skills/verificar-e-publicar/scripts/verificar.mjs [pasta-para-capturas]
// Precisa do Playwright. Sai com código 1 se encontrar problemas.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';

const load = () => {
  for (const base of [`${process.cwd()}/x.js`, `${execSync('npm root -g').toString().trim()}/x.js`]) {
    try { return createRequire(base)('playwright'); } catch { /* tenta o seguinte */ }
  }
  throw new Error('Falta o Playwright: npm i -D playwright && npx playwright install chromium');
};
const { chromium } = load();
const shots = process.argv[2];
if (shots) await mkdir(shots, { recursive: true });

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = createServer(async (request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname)).replace(/\/$/, '/index.html');
  try {
    const body = await readFile(join(process.cwd(), path));
    response.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' }).end(body);
  } catch { response.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise((done) => server.once('listening', done));
const root = `http://127.0.0.1:${server.address().port}/`;

const problems = new Set();
const browser = await chromium.launch();
try {
  for (const [width, height] of [[1440, 900], [1000, 800], [390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    for (const name of ['index', 'portfolio', 'resume', 'contact']) {
      const where = `${name}.html a ${width}px`;
      page.removeAllListeners();
      page.on('pageerror', (error) => problems.add(`${where}: ${error.message}`));
      page.on('response', (response) => { if (response.status() >= 400) problems.add(`${where}: ${response.status()} ${response.url().replace(root, '')}`); });
      await page.goto(`${root}${name}.html`, { waitUntil: 'load' });
      await page.waitForTimeout(400);
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) problems.add(`${where}: scroll horizontal`);
      if (shots) await page.screenshot({ path: join(shots, `${name}-${width}.png`) });
      if (width !== 1440) continue;
      // Textos que ficam iguais ao mudar para inglês: nomes próprios e termos técnicos são normais
      const texts = () => page.evaluate(() => {
        const list = [], walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, (node) => node.parentElement.closest('script, style, .language-toggle') ? 2 : 1);
        while (walker.nextNode()) { const text = walker.currentNode.nodeValue.trim().replace(/\s+/g, ' '); if (/\p{L}{3}/u.test(text)) list.push(text); }
        return list;
      });
      const before = new Set(await texts());
      await page.click('.language-toggle');
      const same = [...new Set(await texts())].filter((text) => before.has(text));
      console.log(`${name}.html, sem tradução (confirmar à vista): ${same.join(' | ')}\n`);
      await page.click('.language-toggle');
      if (name !== 'portfolio') continue;
      for (const problem of await page.evaluate(() => {
        const found = [], number = (element) => Number(element.textContent) || 0;
        const items = [...document.querySelectorAll('.project')], sum = (list) => list.reduce((a, b) => a + b, 0);
        const langs = (element) => Object.fromEntries(element.dataset.langs.split(' ').map((entry) => entry.split(':')));
        const check = (label, shown, expected) => { if (shown !== expected) found.push(`portfolio.html: ${label} mostra ${shown}, devia ser ${expected}`); };
        check('total de projetos', number(document.querySelector('[data-total="projects"]')), items.length);
        check('total de commits', number(document.querySelector('[data-total="commits"]')), sum(items.map((item) => Number(item.dataset.commits))));
        check('total de linguagens', number(document.querySelector('[data-total="langs"]')), new Set(items.flatMap((item) => Object.keys(langs(item)))).size);
        for (const button of document.querySelectorAll('[data-lang]')) check(button.dataset.lang, number(button.querySelector('b')), sum(items.map((item) => Number(langs(item)[button.dataset.lang] || 0))));
        for (const item of items) {
          const row = document.querySelector(`.activity tr[data-id="${item.dataset.id}"]`);
          if (!row || !document.getElementById(`d-${item.dataset.id}`)) { found.push(`portfolio.html: falta a linha ou o detalhe de ${item.dataset.id}`); continue; }
          check(`soma mensal de ${item.dataset.id}`, sum([...row.querySelectorAll('td[data-l]')].map(number)), Number(item.dataset.commits));
          if (row.dataset.langs !== item.dataset.langs || row.dataset.commits !== item.dataset.commits) found.push(`portfolio.html: dados diferentes na tabela e na galeria em ${item.dataset.id}`);
        }
        check('projetos no portátil da página inicial', window.portfolio.projects.length, items.length);
        return found;
      })) problems.add(problem);
    }
    await context.close();
  }
} finally { await browser.close(); server.close(); }
console.log(problems.size ? `PROBLEMAS\n- ${[...problems].join('\n- ')}` : 'Sem problemas.');
process.exitCode = problems.size ? 1 : 0;
