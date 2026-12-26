/* Página inicial: prévias de site, montador e efeitos de mouse */
(function () {
  var SEG = {
    salao: { label: 'Salão de beleza', name: 'Studio Lume', color: '#8C4A3C', kicker: 'Cabelo, cor e cuidado', title: 'Seu horário, do seu jeito', text: 'Escolha o serviço, veja os horários livres e agende em poucos toques.', cta: 'Agendar horário',
      h2: 'Serviços da casa', items: [['Corte', 'Feito para o seu rosto e a sua rotina.'], ['Coloração', 'Da cor natural à mudança completa.'], ['Tratamento', 'Hidratação e reconstrução dos fios.']],
      about: ['Um tempo só seu', ['Hora marcada, sem fila', 'Lembrete no WhatsApp', 'Profissional à sua escolha']], steps: ['Escolha o serviço', 'Marque o horário', 'Venha relaxar'], hours: 'Terça a sábado, 9h às 19h',
      widget: '<b>Horários de hoje</b><div class="w-slots"><i>09:30</i><i>11:00</i><i>14:30</i><i>16:00</i><i>17:30</i><i>18:15</i></div>' },
    oficina: { label: 'Oficina', name: 'Oficina Rota', color: '#E8B010', kicker: 'Mecânica e revisão', title: 'Seu carro pronto para rodar', text: 'Orçamento explicado antes do serviço e aviso quando o carro estiver pronto.', cta: 'Pedir orçamento',
      h2: 'O que fazemos', items: [['Revisão', 'Óleo, filtros e itens de segurança.'], ['Motor', 'Diagnóstico e reparo com explicação.'], ['Freios e suspensão', 'Para rodar firme e sem barulho.']],
      about: ['Sem surpresa na conta', ['Orçamento aprovado por você', 'Fotos do que foi trocado', 'Acompanhamento pelo WhatsApp']], steps: ['Mande o problema', 'Aprove o orçamento', 'Retire o carro'], hours: 'Segunda a sábado, 8h às 18h',
      widget: '<b>Acompanhe seu carro</b><ol class="w-track"><li>Recebido</li><li>Orçamento</li><li>Em serviço</li><li>Pronto</li></ol>' },
    clinica: { label: 'Clínica', name: 'Clínica Clara', color: '#0E7C86', kicker: 'Odontologia', title: 'Cuidado que começa na recepção', text: 'Marque sua consulta sem ligar e chegue sabendo como vai ser o atendimento.', cta: 'Marcar consulta',
      h2: 'Tratamentos', items: [['Avaliação', 'Conversa e exame antes de qualquer plano.'], ['Alinhadores', 'Correção discreta, no seu ritmo.'], ['Exames', 'Imagens explicadas com calma.']],
      about: ['Você entende cada passo', ['Plano explicado antes de começar', 'Confirmação pelo WhatsApp', 'Ambiente preparado para você']], steps: ['Escolha o dia', 'Confirme no WhatsApp', 'Seja atendido'], hours: 'Segunda a sexta, 8h às 19h',
      widget: '<b>Escolha o dia</b><div class="w-cal">' + 'SEG TER QUA QUI SEX'.split(' ').map(function (d, i) { return '<i>' + d + '<u>' + (12 + i) + '</u></i>'; }).join('') + '</div>' },
    padaria: { label: 'Padaria e loja', name: 'Forno & Trigo', color: '#B4531F', kicker: 'Padaria artesanal', title: 'Pão quente saindo agora', text: 'Veja o que tem hoje, faça sua encomenda e passe só para buscar.', cta: 'Fazer encomenda',
      h2: 'Saindo do forno', items: [['Croissant', 'Massa folhada feita na casa.'], ['Bolos', 'Para aniversário ou café da tarde.'], ['Pães', 'Fermentação lenta, casca crocante.']],
      about: ['Feito aqui, todo dia', ['Encomenda pelo WhatsApp', 'Retirada com hora marcada', 'Cardápio sempre atualizado']], steps: ['Veja o cardápio', 'Encomende', 'Busque quentinho'], hours: 'Todos os dias, 6h às 20h',
      widget: '<b><span class="w-dot"></span>Fornada do dia</b><ul class="w-list"><li>Pão francês <i>pronto</i></li><li>Croissant <i>pronto</i></li><li>Bolo de chocolate <i>no forno</i></li></ul>' }
  };
  var KEYS = Object.keys(SEG);
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var all = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  // texto escuro ou claro sobre a cor escolhida, o que der mais contraste
  function on(hex) {
    var l = [1, 3, 5].map(function (i) { var v = parseInt(hex.substr(i, 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    return .2126 * l[0] + .7152 * l[1] + .0722 * l[2] > .179 ? '#17181B' : '#FFFFFF';
  }

  /* cada ramo tem a própria estrutura de página */
  var PAGE = {
    salao: function (s, n, img) {
      return '<div class="s-top"><span>Cabelo, cor e cuidado</span><b>' + n + '</b><em>' + s.cta + '</em></div>' +
        '<div class="s-cover">' + img(0) + '</div>' +
        '<div class="s-intro"><strong>Seu horário,<br><i>do seu jeito</i></strong><p>' + s.text + '</p></div>' +
        '<div class="s-serv">' + img(1) + '<div><h4>' + s.h2 + '</h4>' + s.items.map(function (t) { return '<div class="s-row"><b>' + t[0] + '</b><p>' + t[1] + '</p></div>'; }).join('') + '</div></div>' +
        '<div class="s-book">' + s.widget + '</div>' +
        '<div class="s-pair">' + img(3) + '<div><h4>' + s.about[0] + '</h4><p>' + s.about[1].join('. ') + '.</p></div>' + img(2) + '</div>' +
        '<div class="s-end"><strong>' + n + '</strong><p>' + s.hours + '<br>Rua do Exemplo, 100</p><em>' + s.cta + '</em><small>Exemplo fictício</small></div>';
    },
    oficina: function (s, n, img) {
      return '<div class="o-top"><b>' + n + '</b><span>' + s.hours + '</span><em>' + s.cta + '</em></div>' +
        '<div class="o-cover">' + img(0) + '<div><strong>' + s.title + '</strong><p>' + s.text + '</p><em>' + s.cta + '</em></div></div>' +
        '<div class="o-board">' + s.widget + '</div>' +
        '<div class="o-serv"><h4>' + s.h2 + '</h4>' + s.items.map(function (t, i) { return '<div class="o-row"><small>OS-0' + (i + 1) + '</small><b>' + t[0] + '</b><p>' + t[1] + '</p></div>'; }).join('') + '</div>' +
        '<div class="o-shots">' + img(1) + img(2) + '</div>' +
        '<div class="o-deal"><h4>' + s.about[0] + '</h4><ul>' + s.about[1].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>' +
        '<div class="o-car">' + img(3) + '<ol>' + s.steps.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol></div>' +
        '<div class="o-end"><strong>Conte o que o carro está fazendo</strong><em>' + s.cta + '</em></div>' +
        '<div class="o-foot"><b>' + n + '</b><span>Rua do Exemplo, 100</span><span>Exemplo fictício</span></div>';
    },
    clinica: function (s, n, img) {
      return '<div class="c-top"><b>' + n + '</b><span>Tratamentos &nbsp; Primeira consulta &nbsp; Contato</span><em>' + s.cta + '</em></div>' +
        '<div class="c-cover"><div><strong>' + s.title + '</strong><p>' + s.text + '</p><div class="c-book">' + s.widget + '<div class="c-hours"><u>08:30</u><u class="sel">10:00</u><u>15:30</u></div><em>' + s.cta + '</em></div></div>' + img(1) + '</div>' +
        '<div class="c-serv"><h4>' + s.h2 + '</h4><div>' + s.items.map(function (t, i) { return '<div class="c-row">' + img([0, 2, 3][i]) + '<b>' + t[0] + '</b><p>' + t[1] + '</p></div>'; }).join('') + '</div></div>' +
        '<div class="c-first"><h4>Sua primeira consulta</h4><ol>' + s.steps.map(function (t, i) { return '<li><b>' + t + '</b><p>' + s.about[1][i] + '</p></li>'; }).join('') + '</ol></div>' +
        '<div class="c-visit"><div><h4>Onde e quando</h4><p>Rua do Exemplo, 100</p><em>Como chegar</em></div><dl><dt>Segunda a sexta</dt><dd>8h às 19h</dd><dt>Sábado e domingo</dt><dd>Fechado</dd></dl></div>' +
        '<div class="c-foot"><b>' + n + '</b><span>Exemplo fictício</span></div>';
    },
    padaria: function (s, n, img) {
      return '<div class="p-top"><span>' + s.kicker + '</span><b>' + n + '</b><span>' + s.hours + '</span></div>' +
        '<div class="p-cover">' + img(0) + '<strong>' + s.title + '</strong></div>' +
        '<div class="p-day"><div class="p-board">' + s.widget + '</div><div><p>' + s.text + '</p><em>' + s.cta + '</em></div></div>' +
        '<h4>' + s.h2 + '</h4><div class="p-mosaic">' + [[3, 2], [1, 0], [2, 1]].map(function (a) { var t = s.items[a[1]]; return '<div>' + img(a[0]) + '<b>' + t[0] + '</b><p>' + t[1] + '</p></div>'; }).join('') + '</div>' +
        '<div class="p-order"><strong>Encomende hoje, busque quentinho</strong><ol>' + s.steps.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol><em>' + s.cta + '</em></div>' +
        '<div class="p-foot"><b>' + n + '</b><span>Rua do Exemplo, 100</span><span>Exemplo fictício</span></div>';
    }
  };

  function site(key) {
    var s = SEG[key], color = s.color;
    var img = function (i) { return '<img src="assets/sites/' + key + '-' + i + '.webp" alt="" width="720" height="540" loading="lazy">'; };
    return '<div class="mini m-' + key + '" style="--c:' + color + ';--on:' + on(color) + '">' + PAGE[key](s, s.name, img) + '</div>';
  }

  /* topo: a prévia troca de segmento sozinha até a pessoa escolher */
  var screen = $('#hero-screen'), phone = $('#hero-phone'), url = $('#hero-url'), chips = all('#hero-chips button'), at = 0, timer, held = false;
  function show(i) {
    at = i;
    screen.innerHTML = phone.innerHTML = site(KEYS[i]);
    screen.scrollTop = phone.scrollTop = 0;
    url.textContent = 'exemplo · ' + SEG[KEYS[i]].label.toLowerCase();
    chips.forEach(function (c, j) { c.setAttribute('aria-pressed', i === j); });
  }
  chips.forEach(function (c, i) { c.onclick = function () { held = true; clearInterval(timer); show(i); }; });
  show(0);
  if (!still) {
    var stage = $('#hero-stage'), paused = false;
    ['mouseenter', 'focusin'].forEach(function (e) { stage.addEventListener(e, function () { paused = true; }); });
    ['mouseleave', 'focusout'].forEach(function (e) { stage.addEventListener(e, function () { paused = false; }); });
    timer = setInterval(function () { if (!held && !paused && !document.hidden) show((at + 1) % KEYS.length); }, 6500);
  }

  /* a altura do mouse sobre a tela percorre a página, no computador e no celular juntos */
  if (!still && matchMedia('(pointer: fine)').matches) {
    var goal = 0, pos = 0, raf = 0;
    var roll = function () {
      pos += (goal - pos) * .09;
      [screen, phone].forEach(function (el) { el.scrollTop = pos * (el.scrollHeight - el.clientHeight); });
      raf = Math.abs(goal - pos) > .001 ? requestAnimationFrame(roll) : 0;
    };
    $('#hero-stage').addEventListener('pointermove', function (e) {
      if (e.target.closest('.chips')) return;
      var r = screen.getBoundingClientRect();
      goal = Math.max(0, Math.min(1, (e.clientY - r.top - 40) / (r.height - 80)));
      if (!raf) { pos = screen.scrollTop / Math.max(1, screen.scrollHeight - screen.clientHeight); raf = requestAnimationFrame(roll); }
    });
  }

  /* galeria: a página rola dentro da moldura com o mouse ou o foco em cima */
  all('[data-mini]').forEach(function (el) { el.innerHTML = site(el.dataset.mini); });
  all('.shotbox').forEach(function (b) {
    var roll = function () { var m = $('.mini', b); b.style.setProperty('--roll', Math.min(0, b.querySelector('.screen').clientHeight - m.offsetHeight) + 'px'); };
    ['mouseenter', 'focus', 'click'].forEach(function (e) { b.addEventListener(e, function () { roll(); b.classList.add('on'); }); });
    var s = $('.screen', b), tip = document.createElement('p');
    var leave = function () { b.classList.remove('on', 'manual'); s.scrollTop = 0; tip.textContent = ''; };
    b.addEventListener('mouseleave', leave);
    b.addEventListener('focusout', function (e) { if (!b.contains(e.relatedTarget)) leave(); });

    /* botões de demonstração: o clique para a rolagem automática e passa o controle ao visitante */
    var ctl = '.mini em,.w-slots i,.w-cal i,.c-hours u,.w-track li,.w-list li';
    s.removeAttribute('aria-hidden');
    [].forEach.call(s.querySelectorAll(ctl), function (c) { c.setAttribute('role', 'button'); c.tabIndex = 0; });
    tip.className = 'demo-tip'; tip.setAttribute('role', 'status'); $('.browser', b).appendChild(tip);
    b.addEventListener('click', function (e) {
      if (!b.classList.contains('manual')) {
        var y = -parseFloat(getComputedStyle($('.mini', b)).translate.split(' ')[1] || 0);
        b.classList.add('manual'); if (y) s.scrollTop = y;
      }
      var c = e.target.closest(ctl);
      if (!c) return;
      [].forEach.call(c.parentNode.children, function (x) { x.classList.remove('pick', 'sel'); });
      c.classList.add('pick');
      var t = c.textContent.trim();
      tip.textContent = 'Demonstração: ' + (
        c.matches('.w-slots i,.c-hours u') ? 'horário ' + t + ' escolhido.' :
        c.matches('.w-cal i') ? 'dia ' + c.querySelector('u').textContent + ' escolhido.' :
        c.matches('.w-track li') ? 'carro na etapa "' + t + '".' :
        c.matches('.w-list li') ? c.firstChild.textContent.trim() + ' na sua encomenda.' :
        t === 'Como chegar' ? 'este botão abre o mapa.' : '"' + t + '" abre o WhatsApp da empresa.');
      clearTimeout(tip.timer); tip.timer = setTimeout(function () { tip.textContent = ''; }, 2500);
    });
    b.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches(ctl)) { e.preventDefault(); e.target.click(); }
    });

    /* as seções entram suavemente conforme aparecem dentro da moldura */
    if (!still && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.remove('fx-out'); io.unobserve(x.target); } });
      }, { root: s });
      [].slice.call($('.mini', b).children, 1).forEach(function (el) { el.classList.add('fx-out'); io.observe(el); });
    }
  });

  /* comparação arrastável */
  var cmp = $('#cmp');
  $('#cmp-range').addEventListener('input', function (e) { cmp.style.setProperty('--cut', e.target.value + '%'); });

  /* a linha do tempo acende conforme a rolagem */
  var line = $('#line');
  function light() { var r = line.getBoundingClientRect(); line.style.setProperty('--p', Math.max(0, Math.min(1, (innerHeight * .7 - r.top) / r.height))); }
  addEventListener('scroll', light, { passive: true }); light();

  /* fundo dos exemplos com a cor do exemplo em foco */
  var tints = { salao: 'rgba(140,74,60,.09)', oficina: 'rgba(232,176,16,.12)', clinica: 'rgba(14,124,134,.09)', padaria: 'rgba(180,83,31,.10)' };
  all('.shotbox').forEach(function (b) {
    var key = $('[data-mini]', b).dataset.mini;
    ['mouseenter', 'focus'].forEach(function (e) { b.addEventListener(e, function () { $('#modelos').style.setProperty('--tint', tints[key]); }); });
  });

  /* mouse: luz no topo, elementos em profundidade e botões que acompanham o cursor */
  if (still || !matchMedia('(pointer: fine)').matches) return;
  var hero = $('.h-site');
  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    hero.style.setProperty('--x', x + 'px'); hero.style.setProperty('--y', y + 'px');
    hero.style.setProperty('--px', (x / r.width - .5).toFixed(3)); hero.style.setProperty('--py', (y / r.height - .5).toFixed(3));
  });
  all('.magnet').forEach(function (b) {
    b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.translate = (e.clientX - r.left - r.width / 2) * .18 + 'px ' + (e.clientY - r.top - r.height / 2) * .3 + 'px'; });
    b.addEventListener('pointerleave', function () { b.style.translate = ''; });
  });
})();

/* efeitos: rede de pontos no topo, título palavra a palavra e brilho 3D nos modelos */
(function () {
  var hero = document.querySelector('.h-site');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var h1 = hero.querySelector('h1'), n = 0;
  (function split(el) {
    [].slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType !== 3) return split(node);
      var frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(function (t) {
        if (!t.trim()) return frag.appendChild(document.createTextNode(t));
        var s = document.createElement('span'); s.className = 'word'; s.style.setProperty('--n', n++); s.textContent = t; frag.appendChild(s);
      });
      el.replaceChild(frag, node);
    });
  })(h1);

  var cv = document.createElement('canvas'), g = cv.getContext('2d'), m = { x: -999, y: -999 }, pts = [], seen = true;
  cv.className = 'net'; cv.setAttribute('aria-hidden', 'true'); hero.prepend(cv);
  function size() {
    cv.width = hero.clientWidth; cv.height = hero.clientHeight; pts = [];
    for (var i = 0; i < Math.min(80, cv.width / 16); i++) pts.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, vx: (Math.random() - .5) * .7, vy: (Math.random() - .5) * .7 });
  }
  function draw() {
    requestAnimationFrame(draw);
    if (!seen) return;
    g.clearRect(0, 0, cv.width, cv.height);
    pts.forEach(function (p, i) {
      var dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
      if (d && d < 140) { p.x += dx / d * 2; p.y += dy / d * 2; }
      p.x = (p.x + p.vx + cv.width) % cv.width; p.y = (p.y + p.vy + cv.height) % cv.height;
      g.fillStyle = 'rgba(255,122,0,.65)'; g.fillRect(p.x, p.y, 2, 2);
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], k = Math.hypot(p.x - q.x, p.y - q.y);
        if (k < 110) { g.strokeStyle = 'rgba(255,122,0,' + (1 - k / 110) * .2 + ')'; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); }
      }
    });
  }
  hero.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; });
  hero.addEventListener('pointerleave', function () { m.x = m.y = -999; });
  new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }).observe(hero);
  addEventListener('resize', size);
  size(); draw();

  document.querySelectorAll('.shotbox').forEach(function (box) {
    var b = box.querySelector('.browser');
    if (!b) return;
    box.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = b.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      b.style.setProperty('--x', x + 'px'); b.style.setProperty('--y', y + 'px');
      b.style.transform = 'perspective(1100px) rotateY(' + (x / r.width - .5) * 7 + 'deg) rotateX(' + (.5 - y / r.height) * 7 + 'deg)';
    });
    box.addEventListener('pointerleave', function () { b.removeAttribute('style'); });
  });
})();
