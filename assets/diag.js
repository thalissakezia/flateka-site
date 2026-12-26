/* Teste rápido e calculadora de atendimento */
(function () {
  /* teste rápido */
  var Q = [
    ['q1', 'Seus clientes encontram você no Google?', [['sim', 'Sim, e com boas avaliações'], ['pouco', 'Aparece, mas com poucas avaliações'], ['nao', 'Não sei dizer']]],
    ['q2', 'Quanto tempo você leva para responder no WhatsApp?', [['rapido', 'Poucos minutos'], ['horas', 'Algumas horas'], ['dia', 'Às vezes só no outro dia']]],
    ['q3', 'Você acompanha vendas e resultados em números?', [['sim', 'Sim, toda semana'], ['planilha', 'Numa planilha, quando dá'], ['nao', 'Não acompanho']]]
  ], A = {}, step = 0, quiz = document.getElementById('quiz');
  var QI = {
    'Raio-X': ['raiox.jpg', 1080, 810, 'Painel com indicadores de visibilidade local no Google'],
    'Presença': ['presenca.jpg', 1080, 810, 'Plaquinha de avaliação do Google com celular se aproximando'],
    'Atendimento': ['atendimento.jpg', 986, 554, 'Atendente em um computador com conversa de WhatsApp na tela'],
    'Gestão completa': ['gestao.jpg', 1080, 810, 'Duas pessoas analisando um painel de resultados no monitor']
  };
  function result() {
    var plan = 'Raio-X', text = 'Comece entendendo onde a sua empresa está. Em 48 horas você recebe a nota e as 3 melhorias mais rápidas.';
    if (A.q3 === 'nao' && A.q2 !== 'rapido') { plan = 'Gestão completa'; text = 'Atendimento lento e sem números para acompanhar: vale organizar tudo de uma vez, com automação e um painel para decidir.'; }
    else if (A.q2 !== 'rapido') { plan = 'Atendimento'; text = 'O maior ganho agora é responder rápido. Cliente que espera costuma comprar do concorrente.'; }
    else if (A.q1 !== 'sim') { plan = 'Presença'; text = 'Você atende bem, mas pouca gente vê. Placas de avaliação e um perfil caprichado no Google ajudam nisso.'; }
    return [plan, text];
  }
  function renderQuiz() {
    var done = step >= 3, h = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px"><span class="tag" style="color:#FF9A4D">Teste rápido · menos de 1 minuto</span><span class="small" style="color:#BFC2C8">' + (done ? 'Resultado' : 'Pergunta ' + (step + 1) + ' de 3') + '</span></div>' +
      '<div class="bar" aria-hidden="true"><i style="width:' + (done ? 100 : step / 3 * 100 + 8) + '%"></i></div>';
    if (!done) {
      var q = Q[step];
      h += '<h2 style="color:#fff;font-size:clamp(24px,3.4vw,34px)">' + q[1] + '</h2><div class="opts">' + q[2].map(function (o, i) { return '<button class="opt" data-v="' + o[0] + '"><b>' + 'ABC'[i] + '</b>' + o[1] + '</button>'; }).join('') + '</div>' +
        (step ? '<button class="link-btn" id="back">← Voltar</button>' : '');
    } else {
      var r = result(), im = QI[r[0]];
      h += '<div class="res"><div class="res-left"><span class="res-plan">' + r[0] + '</span><figure class="res-img"><img src="assets/quiz/' + im[0] + '" width="' + im[1] + '" height="' + im[2] + '" alt="' + im[3] + '"></figure></div>' +
        '<div class="res-right"><h3 class="res-lbl">O melhor começo para a sua empresa é o plano ' + r[0] + '</h3><p class="res-desc">' + r[1] + '</p>' +
        '<div class="res-btns"><a class="btn primary" href="' + FX.WA('Olá, fiz o teste no site da Flateka e o resultado foi o plano ' + r[0] + '.') + '">Falar sobre o plano ' + r[0] + '</a><a class="btn" style="border:1.5px solid #6B6F76;color:#fff" href="planos.html">Comparar todos os planos</a><button class="link-btn" id="again">Refazer o teste</button></div></div></div>';
    }
    quiz.innerHTML = h;
    quiz.querySelectorAll('.opt').forEach(function (b) { b.onclick = function () { A[Q[step][0]] = b.dataset.v; step++; renderQuiz(); var f = quiz.querySelector('.opt, .btn'); f && f.focus(); }; });
    var bk = document.getElementById('back'); if (bk) bk.onclick = function () { step--; renderQuiz(); };
    var ag = document.getElementById('again'); if (ag) ag.onclick = function () { step = 0; A = {}; renderQuiz(); };
  }
  renderQuiz();

  /* calculadora */
  var m = document.getElementById('msgs'), n = document.getElementById('mins'), r = document.getElementById('rate');
  function calc() {
    var hrs = Math.round(m.value * n.value * 22 / 60);
    document.getElementById('v-msgs').textContent = m.value;
    document.getElementById('v-mins').textContent = n.value + ' min';
    document.getElementById('v-rate').textContent = 'R$ ' + r.value;
    document.getElementById('hours').textContent = hrs;
    document.getElementById('cost').textContent = 'R$ ' + (hrs * r.value).toLocaleString('pt-BR');
  }
  [m, n, r].forEach(function (e) { e.addEventListener('input', calc); }); calc();
})();
