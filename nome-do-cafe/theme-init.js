(function () {
  var r = document.documentElement, t = null;
  try { t = localStorage.getItem('tema'); } catch (e) {}
  if (!t) t = r.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  r.setAttribute('data-theme', t);
})();
