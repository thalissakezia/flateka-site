/* Flateka — comportamentos compartilhados (menu, rodapé, ícones, animações) */
(function () {
  var NUM = '5521971775223', MAIL = 'flateka.com@gmail.com';
  var WA = function (t) { return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(t); };
  var ICONS = {
    search: 'M11 4a7 7 0 1 0 4.9 12l4.1 4M8 11h6',
    nfc: 'M8 8.5a5 5 0 0 1 0 7M11.5 6a8.5 8.5 0 0 1 0 12M15 3.5a12 12 0 0 1 0 17',
    chat: 'M4 5h16v11H8l-4 4zM8 9h8M8 12h5',
    cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    chart: 'M4 19V9M10 19V5M16 19v-7M2 19h20',
    site: 'M3 5h18v14H3zM3 9h18M7 7h.01',
    pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 10h.01',
    sync: 'M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5',
    up: 'M3 17l6-6 4 4 8-8M15 7h6v6',
    star: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z',
    tool: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',
    mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
    wa: 'M4 20l1.3-4.2A8 8 0 1 1 8.4 19zM9 9c0 3 3 6 6 6l1.2-1.4-2-1-.9.7c-1-.4-1.9-1.3-2.3-2.3l.7-.9-1-2z',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'
  };
  var PAGES = [['index.html', 'Home'], ['servicos.html', 'Serviços'], ['planos.html', 'Planos'], ['avulsos.html', 'Planos Avulsos'], ['exemplos.html', 'Exemplos']];
  var WAICON = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';
  var here = (location.pathname.split('/').pop() || 'index.html');
  var svg = function (p, s) {
    return '<svg width="' + (s || 24) + '" height="' + (s || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + p + '"/></svg>';
  };

  var top = document.getElementById('top');
  if (top) {
    top.className = 'top';
    top.innerHTML = '<div class="wrap"><a class="brand" href="index.html" aria-label="Flateka, página inicial"><img src="assets/logo-horizontal.png" alt="Flateka" width="168" height="44"></a>' +
      '<button class="burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">' + svg('M4 7h16M4 12h16M4 17h16', 22) + '</button>' +
      '<nav class="main" id="menu" aria-label="Principal">' +
      PAGES.map(function (p) { return '<a href="' + p[0] + '"' + (here === p[0] ? ' aria-current="page"' : '') + '>' + p[1] + '</a>'; }).join('') +
      '<a class="btn" href="contato.html"' + (here === 'contato.html' ? ' aria-current="page"' : '') + '>Fale Conosco</a></nav></div>';
    var b = top.querySelector('.burger'), m = top.querySelector('nav');
    b.addEventListener('click', function () { var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
  }

  var foot = document.getElementById('foot');
  if (foot) {
    foot.className = 'foot';
    var hi = 'Olá, vim pelo site da Flateka';
    foot.innerHTML = '<div class="wrap foot-grid">' +
      '<div class="foot-brand"><img src="assets/logo-horizontal.png" alt="Flateka"><p>Sites e soluções digitais para pequenas e médias empresas.</p></div>' +
      '<nav aria-label="Institucional"><h2>Institucional</h2><a href="index.html#sobre">Sobre nós</a><a href="servicos.html">Nossos serviços</a><a href="contato.html">Contato</a></nav>' +
      '<div><h2>Contato</h2><a href="' + WA(hi) + '" target="_blank" rel="noopener">WhatsApp (21) 97177-5223</a><a href="mailto:' + MAIL + '">' + MAIL + '</a></div>' +
      '<nav aria-label="Informações legais"><h2>Informações legais</h2><a href="politica-de-privacidade.html">Política de Privacidade</a><a href="politica-de-cookies.html">Política de Cookies</a><a href="termos-de-uso.html">Termos de Uso</a><a href="protecao-de-dados-lgpd.html">Proteção de Dados e LGPD</a></nav>' +
      '</div><div class="wrap"><ul class="seals"><li>🔒 Conexão segura (HTTPS)</li><li><a href="politica-de-privacidade.html">🛡️ Veja como cuidamos dos seus dados</a></li><li>💬 Atendimento direto pelo WhatsApp</li><li>📄 Preço combinado antes de começar</li></ul></div><div class="foot-copy"><div class="wrap"><p>© 2026 Flateka. Todos os direitos reservados.</p></div></div>';
  }

  // botão flutuante de WhatsApp
  var fab = document.createElement('a');
  fab.className = 'wa-fab';
  fab.href = WA('Olá, vim pelo site da Flateka');
  fab.target = '_blank'; fab.rel = 'noopener';
  fab.setAttribute('aria-label', 'Conversar com a Flateka no WhatsApp');
  fab.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + WAICON + '"/></svg>';
  document.body.appendChild(fab);


  document.querySelectorAll('.car-ctl .arrow').forEach(function (b) { b.addEventListener('click', function () { var t = document.getElementById(b.dataset.t); t && t.scrollBy({ left: b.dataset.d * t.clientWidth * .8, behavior: 'smooth' }); }); });

  document.querySelectorAll('[data-ic]').forEach(function (el) { el.innerHTML = svg(ICONS[el.dataset.ic] || '', +el.dataset.s || 24); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });

  document.addEventListener('mousemove', function (e) {
    var c = e.target.closest && e.target.closest('.spot');
    if (c) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
    var t = e.target.closest && e.target.closest('[data-tilt]');
    if (t) { var q = t.getBoundingClientRect(); t.style.setProperty('--ry', ((e.clientX - q.left) / q.width - .5) * 16 + 'deg'); t.style.setProperty('--rx', -((e.clientY - q.top) / q.height - .5) * 16 + 'deg'); }
  });
  document.addEventListener('mouseout', function (e) {
    var t = e.target.closest && e.target.closest('[data-tilt]');
    if (t && !t.contains(e.relatedTarget)) { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); }
  });

  // contador animado: <b data-count="48">
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var to = +el.dataset.count, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { el.textContent = to; return; }
    var t0 = performance.now();
    (function tick(t) { var k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(t0);
  });

  window.FX = { WA: WA, svg: svg, ICONS: ICONS, MAIL: MAIL };
})();

/* Medição de cliques no WhatsApp (GA4). Inativa até GA_ID ser preenchido. */
(function () {
  var GA_ID = 'G-FL1QEFR214'; // ex.: 'G-XXXXXXXXXX'. Ao preencher, atualize a política de privacidade e de cookies.
  if (!GA_ID) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied' }); // sem cookies
  gtag('js', new Date()); gtag('config', GA_ID, { allow_google_signals: false });
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
    if (a) gtag('event', 'whatsapp_click', { page: location.pathname });
  });
})();
