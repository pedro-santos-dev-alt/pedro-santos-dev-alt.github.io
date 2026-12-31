(() => {
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const items = $$('.project'), rows = $$('.activity tbody tr'), picks = $$('[data-pick]');
  const filters = $$('[data-filter]'), languages = $$('[data-lang]');
  let category = 'all', language = null;
  const lines = ({ dataset }) => Object.fromEntries(dataset.langs.split(' ').map((entry) => { const [name, count] = entry.split(':'); return [name, Number(count)]; }));
  const most = Math.max(...languages.map((button) => Number(button.querySelector('b').textContent)));

  const select = (id) => {
    $$('.detail').forEach((detail) => { detail.hidden = detail.id !== `d-${id}`; });
    picks.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.pick === id)));
  };
  picks.forEach((button) => button.addEventListener('click', () => {
    select(button.dataset.pick);
    const panel = document.getElementById('projeto'), box = panel.getBoundingClientRect();
    if (box.top < 0 || box.top > innerHeight * 0.6) {
      panel.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }));

  // Os totais e as listas mostram só o que passa nos filtros
  const inCategory = ({ dataset }) => category === 'all' || dataset.category === category;
  const matches = (element) => inCategory(element) && (!language || language in lines(element));
  const apply = () => {
    const shown = items.filter(matches);
    [...items, ...rows].forEach((element) => { element.hidden = !matches(element); });
    const totals = {
      projects: shown.length,
      commits: shown.reduce((sum, { dataset }) => sum + Number(dataset.commits), 0),
      langs: new Set(shown.flatMap((item) => Object.keys(lines(item)))).size
    };
    Object.entries(totals).forEach(([name, value]) => { document.querySelector(`[data-total="${name}"]`).textContent = value; });
    languages.forEach((button) => {
      const count = items.filter(inCategory).reduce((sum, item) => sum + (lines(item)[button.dataset.lang] || 0), 0);
      button.querySelector('b').textContent = count;
      button.querySelector('i').style.setProperty('--w', count / most);
      button.disabled = !count;
      button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    });
    filters.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    const current = document.querySelector('.detail:not([hidden])').id.slice(2);
    if (shown.length && !shown.some(({ dataset }) => dataset.id === current)) select(shown[0].dataset.id);
  };
  filters.forEach((button) => button.addEventListener('click', () => { category = button.dataset.filter; language = null; apply(); }));
  languages.forEach((button) => button.addEventListener('click', () => { language = language === button.dataset.lang ? null : button.dataset.lang; apply(); }));

  const label = (button) => { button.textContent = window.portfolio.t(button.getAttribute('aria-pressed') === 'true' ? 'Ver ilustração' : 'Ver captura real'); };
  $$('.swap').forEach((button) => button.addEventListener('click', () => {
    const real = button.getAttribute('aria-pressed') !== 'true', frame = button.parentElement;
    button.setAttribute('aria-pressed', String(real));
    frame.querySelector('.real').hidden = !real;
    frame.querySelector('.art').hidden = real;
    label(button);
  }));
  document.addEventListener('languagechange:site', () => $$('.swap').forEach(label));
})();
