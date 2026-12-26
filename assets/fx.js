/* animações próprias, usadas no site e nos exemplos. Sem JS a página aparece normal. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return;
  var CARDS = '.card,.box,.plan,.price,.svc,article:not(.shotbox),details';
  var ENTER = 'h2,' + CARDS + ',li,figure:not(.shotbox),main img,section img';
  var BTN = '.btn,button';
  var fine = matchMedia('(pointer: fine)').matches;

  var css = document.createElement('style');
  css.textContent =
    'p a:not(.btn),li a:not(.btn),footer a:not(.btn){text-decoration:none;background:linear-gradient(currentColor,currentColor) 0 100%/0 2px no-repeat;transition:background-size .35s}p a:not(.btn):hover,li a:not(.btn):hover,footer a:not(.btn):hover{background-size:100% 2px}' +
    '#fx-bar{position:fixed;left:0;top:0;width:100%;height:3px;z-index:9999;transform-origin:0 0;scale:0 1;pointer-events:none;background:linear-gradient(90deg,#FF7A00,#FF4A1F)}' +
    '.fx-shine{overflow:hidden}.fx-shine>.fx-s,.fx-r{position:absolute;pointer-events:none}' +
    '.fx-s{top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg)}' +
    '.fx-r{width:12px;height:12px;margin:-6px;border-radius:50%;background:currentColor;opacity:.35}';
  document.head.appendChild(css);

  var bar = document.createElement('div'); bar.id = 'fx-bar'; document.body.appendChild(bar);

  var io = new IntersectionObserver(function (es) {
    var i = 0;
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      var img = el.tagName === 'IMG';
      el.animate(img ? [{ opacity: 0, clipPath: 'inset(18% 12%)' }, { opacity: 1, clipPath: 'inset(0%)' }]
        : [{ opacity: 0, translate: '0 36px', filter: 'blur(6px)' }, { opacity: 1, translate: '0 0', filter: 'blur(0)' }],
        { duration: 800, delay: Math.min(i++, 5) * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      var t = el.matches('b,strong') ? el : el.querySelector('.price b,.price strong,.val');
      if (t) count(t);
    });
  }, { threshold: .12 });

  function count(el) {
    var m = el.childElementCount === 0 && /^(\D*)(\d{2,4})(\D*)$/.exec(el.textContent);
    if (!m) return;
    var end = +m[2], start = performance.now();
    requestAnimationFrame(function step(now) {
      var p = Math.min(1, (now - start) / 900);
      el.textContent = m[1] + Math.round(end * (1 - Math.pow(1 - p, 3))) + m[3];
      if (p < 1) requestAnimationFrame(step);
    });
  }

  var seen = new WeakSet();
  function scan() {
    document.querySelectorAll(ENTER).forEach(function (el) {
      if (seen.has(el) || el.closest('header,nav,.mini,.screen,.reveal,.reveal *')) return;
      seen.add(el); io.observe(el);
    });
  }
  scan();
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });

  function onScroll() {
    bar.style.scale = scrollY / (document.documentElement.scrollHeight - innerHeight || 1) + ' 1';
    document.querySelectorAll('.hero img,header + section img').forEach(function (el) {
      if (!el.closest('.screen,.mini')) el.style.scale = 1 + Math.min(scrollY, 600) * .00012;
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if (fine) document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest(CARDS);
    if (c !== on) { if (on) { on.style.transform = ''; on.style.backgroundImage = ''; } on = c; }
    if (!c || c.tagName === 'DETAILS') return;
    var r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    c.style.transform = 'perspective(900px) rotateY(' + (x / r.width - .5) * 5 + 'deg) rotateX(' + (.5 - y / r.height) * 5 + 'deg)';
    if (getComputedStyle(c).backgroundImage === 'none' || c.style.backgroundImage)
      c.style.backgroundImage = 'radial-gradient(260px circle at ' + x + 'px ' + y + 'px,rgba(255,122,0,.14),transparent 70%)';
  });
  var on = null;

  document.addEventListener('pointerover', function (e) {
    var b = e.target.closest && e.target.closest(BTN);
    if (!b || (e.relatedTarget && b.contains(e.relatedTarget)) || b.closest('.mini,.screen')) return;
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    b.classList.add('fx-shine');
    var s = document.createElement('span'); s.className = 'fx-s'; s.setAttribute('aria-hidden', 'true'); b.appendChild(s);
    s.animate([{ left: '-60%' }, { left: '130%' }], { duration: 700 }).onfinish = function () { s.remove(); };
  });
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest(BTN);
    if (!b || !b.classList.contains('fx-shine')) return;
    var r = b.getBoundingClientRect(), s = document.createElement('span'); s.className = 'fx-r';
    s.style.left = e.clientX - r.left + 'px'; s.style.top = e.clientY - r.top + 'px'; b.appendChild(s);
    s.animate([{ scale: 1, opacity: .35 }, { scale: 24, opacity: 0 }], { duration: 600 }).onfinish = function () { s.remove(); };
  });
})();
