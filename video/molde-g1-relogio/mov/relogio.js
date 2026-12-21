/* CENA 1 · RELÓGIO (0–12,5 s). Tempos em SEGUNDOS locais da cena (a cena começa em 0). Mexeu aqui → python3 junta.py.
   Mecanismo (referência A): um objeto no centro e a MENSAGEM dele troca na batida (0,5 s). Efeitos (referência B): soco de zoom na batida,
   clarão curto, "o objeto fica, o mundo troca". Faixas (referência C): as linhas da lista "Esporte" viram BEACH TENNIS · PADEL · TÊNIS. */
(function () {
  var C = K.cena('relogio'), tl = gsap.timeline({ paused: true }), R = K.r5(tl, C), F = K.F, $ = R.$, MUNDO = '#r-mundo';

  /* ---------- QUANDO (s): mude aqui para reordenar ---------- */
  var T = {
    iniciar: 0.55,                 // toque em Iniciar
    tipo: 1.0, jogoTq: 1.55,       // "Jogo ou treino?" entra · toque em Jogo
    esporte: 2.0, faixas: 2.35,    // "Esporte" entra · as linhas viram as três faixas
    bt: 3.0, padel: 3.5, tenis: 4.0,   // cada faixa acende numa batida
    escolhe: 4.5,                  // toque no beach tennis: a faixa vira o mundo
    c3: 5.0, c2: 5.5, c1: 6.0,     // Pronto? 3 · 2 · 1
    jogo: 6.5,                     // Em jogo · BT (o tempo corre até 9,85)
    ctl: 10.0, segura: 10.45,       // desliza para os controles · segura o Finalizar
    salvo: 11.0,                   // Jogo salvo
  };

  /* ---------- ONDE: a tela do relógio no MUNDO começa em (254, 619); 1 px da captura (416×496) = 1,375 px do mundo ---------- */
  var S = 1.375, TX = 254, TY = 619, CY = 1024;
  function w(px, py) { return { x: TX + px * S, y: TY + py * S }; }
  // vistas da câmera: o ponto (x, y) do mundo vai para (540, cy) do quadro com zoom z
  var V = {
    abre:   { x: 540, y: w(0, 172).y, z: 1.34, cy: 960 },    // quadro 0: perto do botão Iniciar
    heroi:  { x: 540, y: 960, z: 1.14, cy: CY },
    h2:     { x: 540, y: 960, z: 1.19, cy: CY },             // vista EXATA no instante em que as linhas viram faixas
    dentro: { x: 540, y: w(0, 300).y, z: 3.4, cy: 960 },     // a câmera atravessa a lista
    volta:  { x: 540, y: 960, z: 1.8, cy: CY },
    conta:  { x: 540, y: 960, z: 1.2, cy: CY },
    perto:  { x: 540, y: w(0, 236).y, z: 1.3, cy: 1000 },   // perto dos números do jogo
    ctl:    { x: 540, y: 960, z: 1.17, cy: CY },
    fim:    { x: 540, y: 960, z: 1.22, cy: CY },             // pose do último quadro: a cena do celular começa IGUAL (mov/celular.js, V.rel)
  };
  function alvo(v) { return R.alvo(v); }
  function cam(t, v, d, e) { tl.to(MUNDO, Object.assign(alvo(v), { duration: d, ease: e || 'power3.inOut', force3D: false }), t); }
  gsap.set(MUNDO, alvo(V.abre));
  var O = R.orbita({ peso: 0, id: 'r-orb' });

  /* ---------- ferramentas ---------- */
  function soco(t, f, giro, d) { tl.fromTo('#r-kick', { scale: f || 1.045, rotation: giro || 0 }, { scale: 1, rotation: 0, duration: d || 0.45, ease: 'expo.out', immediateRender: false }, t); }
  function clarao(t, a) { tl.fromTo('#r-clarao', { opacity: a }, { opacity: 0, duration: 0.34, ease: 'power2.out', immediateRender: false }, t); }
  function luz(t) { tl.fromTo('#r-luz', { opacity: 0.6, scale: 1.08 }, { opacity: 0.3, scale: 1, duration: 0.6, ease: 'power2.out', immediateRender: false }, t); }
  function aperta(sel, t) { tl.fromTo(sel, { opacity: 0.36 }, { opacity: 0, duration: 0.42, ease: 'power2.out', immediateRender: false }, t); }
  function reflexo(t, d) { tl.fromTo('#r-refl', { x: 0 }, { x: 1500, duration: d, ease: 'sine.inOut', immediateRender: false }, t); }
  // navegação do relógio: a tela nova entra pela direita por cima da velha (push do watchOS), junto com o soco da batida
  function empurra(sai, entra, t) {
    tl.set(entra, { opacity: 1 }, t);
    tl.fromTo(entra, { x: 416 }, { x: 0, duration: 0.3, ease: 'expo.out', immediateRender: false }, t);
    tl.fromTo(sai, { x: 0 }, { x: -150, duration: 0.3, ease: 'expo.out', immediateRender: false }, t);
    tl.set(sai, { opacity: 0 }, t + 0.3);
    soco(t, 1.045, 0); luz(t);
  }
  // legenda empilhada: palavra por palavra; some inteira em `ate`. QUEBRA se faltar tempo de leitura (1 s a cada 3 palavras + 0,5 s)
  function legenda(id, t, ate, passo) {
    passo = passo == null ? 0.09 : passo;
    var ws = document.querySelectorAll('#' + id + ' i'), n = ws.length, cheio = (ate - 0.16) - (t + (n - 1) * passo + 0.11);   // 0,11 s = a palavra já está a 90%
    if (cheio + 0.001 < n / 3 + 0.5) throw new Error('legenda #' + id + ' fica ' + cheio.toFixed(2) + ' s; precisa de ' + (n / 3 + 0.5).toFixed(2) + ' s');
    ws.forEach(function (el, i) { tl.fromTo(el, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.32, ease: 'expo.out', immediateRender: false }, t + i * passo); });
    tl.to('#' + id, { opacity: 0, duration: 0.16, ease: 'power1.in' }, ate - 0.16);
  }

  /* ================= 0,0 – 1,0 · Iniciar ================= */
  cam(0, V.heroi, 0.95, 'expo.out');
  cam(0.95, V.h2, T.faixas - 0.95, 'none');                    // deriva lenta até o instante em que as linhas viram faixas
  reflexo(0.15, 1.5);
  R.toque('#r-d1', T.iniciar, w(207.5, 140)); aperta('#r-p1', T.iniciar);
  tl.to(O.peso, { v: 0.5, duration: 0.8, ease: 'sine.inOut' }, 0.6);
  legenda('r-cp1', 0.05, 2.38, 0.06);

  /* ================= 1,0 – 2,0 · Jogo ou treino? ================= */
  empurra('#r-ini', '#r-tipo', T.tipo);
  R.toque('#r-d2', T.jogoTq, w(300, 235)); aperta('#r-p2', T.jogoTq);

  /* ================= 2,0 – 2,35 · Esporte ================= */
  empurra('#r-tipo', '#r-esp', T.esporte);
  tl.to(O.peso, { v: 0, duration: 0.28, ease: 'sine.inOut' }, T.esporte - 0.02);   // de frente: as faixas nascem EM CIMA das linhas

  /* ================= 2,35 – 4,5 · as linhas da lista viram BEACH TENNIS · PADEL · TÊNIS ================= */
  var tM = T.faixas, kM = S * V.h2.z, PARA = [140, 653, 1166], ALT = 493, FX = [], tAbre = T.escolhe, ABRE = 0.36,
    ROW = [[171, 246], [260, 334], [348, 423]], CYF = [276, 296, 272];   // ROW = linhas na captura · CYF = linha da foto (0–768) que fica no meio da faixa
  function rc(r) { return 'inset(' + r.top.toFixed(2) + 'px ' + (1080 - r.left - r.width).toFixed(2) + 'px ' + (1920 - r.top - r.height).toFixed(2) + 'px ' + r.left.toFixed(2) + 'px round ' + r.r.toFixed(2) + 'px)'; }
  function linha(i) { var a = R.q(w(4, ROW[i][0]), V.h2); return { left: a.x, top: a.y, width: 408 * kM, height: (ROW[i][1] - ROW[i][0]) * kM, r: 28 * kM }; }
  function faixa(i) { return { left: 40, top: PARA[i], width: 1000, height: ALT, r: 46 }; }
  [1, 2, 3].forEach(function (n, i) {
    var b = '#r-bn' + n, el = $('r-bn' + n), de = linha(i), para = faixa(i), t = tM + i * 0.035, cy = PARA[i] + ALT / 2;
    // o que mora dentro da faixa fica parado no QUADRO: a quadra e o rótulo no lugar final; o texto da linha, em cima do texto do relógio
    el.querySelector('.bi').style.top = (cy - CYF[i]) + 'px'; el.querySelector('.br').style.top = PARA[i] + 'px';
    var tx = el.querySelector('.bl'), p = R.q(w(16, ROW[i][0] + 6), V.h2);
    tx.style.left = p.x.toFixed(2) + 'px'; tx.style.top = p.y.toFixed(2) + 'px'; tx.style.width = (384 * kM).toFixed(2) + 'px'; tx.style.height = ((ROW[i][1] - ROW[i][0] - 12) * kM).toFixed(2) + 'px';
    var sp = el.querySelector('.br span'), txt = sp.textContent; sp.textContent = '';
    txt.split('').forEach(function (c) { var ch = document.createElement('i'); ch.textContent = c === ' ' ? '\u00a0' : c; sp.appendChild(ch); });
    gsap.set(b, { transformOrigin: '540px ' + cy + 'px' }); FX.push({ el: el, de: de, para: para, t: t });
    gsap.set(b + ' .bi', { transformOrigin: '576px ' + CYF[i] + 'px' });
    tl.set(b, { opacity: 1 }, tM);
    tl.to(b + ' .bl', { opacity: 0, x: -30, duration: 0.2, ease: 'power2.in' }, t + 0.04);
    tl.to(b + ' .bi', { opacity: 1, duration: 0.2, ease: 'power1.inOut' }, t + 0.2);
    tl.to(b + ' .bv', { opacity: 0.6, duration: 0.2, ease: 'power1.inOut' }, t + 0.2);
    tl.to(b + ' .br', { opacity: 0.36, duration: 0.2, ease: 'power1.out' }, t + 0.4);   // termina ANTES do acende() (tweens sobrepostos erram no seek)
  });
  tl.set('#r-esp', { opacity: 0 }, tM); tl.set('#r-esp0', { opacity: 1 }, tM);   // as três linhas saíram do relógio: agora são as faixas
  var eM = gsap.parseEase('expo.inOut'), eA = gsap.parseEase('power3.inOut'), CHEIO = { left: 0, top: 0, width: 1080, height: 1920, r: 0 };
  function mix(a, b, p) { return { left: a.left + (b.left - a.left) * p, top: a.top + (b.top - a.top) * p, width: a.width + (b.width - a.width) * p, height: a.height + (b.height - a.height) * p, r: a.r + (b.r - a.r) * p }; }
  function pintaFaixas(t) {
    FX.forEach(function (f, i) {
      var p = Math.max(0, Math.min(1, (t - f.t) / 0.62)), r = mix(f.de, f.para, eM(p));
      if (i === 0 && t > tAbre) r = mix(f.para, CHEIO, eA(Math.min(1, (t - tAbre) / ABRE)));
      f.el.style.clipPath = rc(r);
    });
  }
  // cada quadra anda devagar dentro da faixa (a câmera nunca para)
  var dF = tAbre - tM + 0.4;
  tl.fromTo('#r-bn1 .bi', { scale: 1.0, x: -12 }, { scale: 0.93, x: 12, duration: tAbre - tM, ease: 'none', immediateRender: false }, tM);
  tl.fromTo('#r-bn2 .bi', { scale: 0.93, x: 14 }, { scale: 1.0, x: -14, duration: dF, ease: 'none', immediateRender: false }, tM);
  tl.fromTo('#r-bn3 .bi', { scale: 1.0, x: -10 }, { scale: 0.93, x: 10, duration: dF, ease: 'none', immediateRender: false }, tM);
  // a câmera atravessa a tela do relógio
  cam(tM, V.dentro, 0.6, 'power2.in');
  tl.fromTo(MUNDO, { filter: 'blur(0px)' }, { filter: 'blur(14px)', duration: 0.4, ease: 'power1.in', immediateRender: false }, tM + 0.08);
  tl.to(MUNDO, { opacity: 0, duration: 0.26, ease: 'power1.in' }, tM + 0.26);
  tl.set(MUNDO, { visibility: 'hidden' }, tM + 0.56);
  tl.to('#r-escuro', { opacity: 0.8, duration: 0.5, ease: 'power1.inOut' }, tM);
  tl.to('#r-topo', { opacity: 0, duration: 0.3, ease: 'power1.inOut' }, tM);                 // a faixa escura do título sai: ela apagava o beach tennis
  tl.to('#r-topo', { opacity: 1, duration: 0.4, ease: 'power1.inOut' }, T.escolhe + 0.25);   // volta quando a faixa escolhida já abriu (a legenda entra em seguida)
  legenda('r-cp4', T.escolhe + 0.30, T.jogo - 0.04, 0.06);
  function acende(n, t) {
    var b = '#r-bn' + n;
    tl.to(b + ' .bv', { opacity: 0, duration: 0.14, ease: 'power2.out' }, t);
    tl.fromTo(b + ' .bb', { opacity: 0.42 }, { opacity: 0, duration: 0.5, ease: 'power2.out', immediateRender: false }, t);
    tl.to(b + ' .br', { opacity: 1, duration: 0.14, ease: 'power2.out' }, t);
    var ls = document.querySelectorAll(b + ' .br span i'), m = (ls.length - 1) / 2;
    tl.fromTo(ls, { x: function (i) { return (i - m) * 12; } }, { x: 0, duration: 0.8, ease: 'expo.out', immediateRender: false }, t);
    tl.fromTo(b, { scale: 1.035 }, { scale: 1, duration: 0.5, ease: 'expo.out', immediateRender: false }, t);
  }
  acende(1, T.bt); acende(2, T.padel); acende(3, T.tenis);

  /* ================= 4,5 – 5,0 · toque no beach tennis: a faixa vira o mundo e o relógio volta ================= */
  K.toque4(tl, '#r-d3', tAbre - 0.05, { x: 800, y: 500 });
  tl.to('#r-faixas .br', { opacity: 0, duration: 0.14, ease: 'power1.in' }, tAbre);
  tl.to('#r-bn1 .bi', { scale: 2.5, x: 0, y: 960 - (PARA[0] + ALT / 2) - (384 - CYF[0]) * 2.5, filter: 'blur(3.6px)', duration: ABRE, ease: 'power3.inOut' }, tAbre);
  tl.to('#r-bn1 .bv', { opacity: 0.5, duration: ABRE, ease: 'power1.inOut' }, tAbre);
  // as outras duas são empurradas pela borda de baixo da que abre: mesma curva, mesmo tempo
  tl.to(['#r-bn2', '#r-bn3'], { y: 1920 - (PARA[0] + ALT), duration: ABRE, ease: 'power3.inOut' }, tAbre);
  tl.set('#r-faixas', { zIndex: 15 }, tAbre);
  tl.set('#r-amb', { opacity: 1 }, tAbre + ABRE); tl.set('#r-escuro', { opacity: 0.5 }, tAbre + ABRE);
  tl.to('#r-bn1', { opacity: 0, duration: 0.2, ease: 'none' }, tAbre + 0.45);
  tl.set(['#r-esp0', '#r-esp'], { opacity: 0 }, tAbre - 0.1); tl.set('#r-cont', { opacity: 1 }, tAbre - 0.1);
  tl.set(MUNDO, { visibility: 'visible' }, tAbre + 0.24);
  tl.fromTo(MUNDO, alvo(V.volta), Object.assign(alvo(V.heroi), { duration: 0.4, ease: 'expo.out', immediateRender: false, force3D: false }), tAbre + 0.24);
  tl.fromTo(MUNDO, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'none', immediateRender: false }, tAbre + 0.25);
  tl.fromTo(MUNDO, { filter: 'blur(14px)' }, { filter: 'blur(0px)', duration: 0.26, ease: 'power2.out', immediateRender: false }, tAbre + 0.25);
  tl.set(MUNDO, { filter: 'none' }, tAbre + 0.53);
  tl.fromTo('#r-amb', { scale: 1.0 }, { scale: 1.12, duration: C.dur - (tAbre + ABRE), ease: 'none', immediateRender: false, transformOrigin: '50% 45%' }, tAbre + ABRE);

  /* ================= 5,0 – 6,5 · Pronto? 3 · 2 · 1 (um soco por número) ================= */
  function numero(t) {
    tl.fromTo('#r-num', { scale: 1.4 }, { scale: 1, duration: F(7), ease: 'expo.out', immediateRender: false }, t);
    soco(t, 1.06, 0, 0.42); luz(t);
  }
  numero(T.c3); numero(T.c2); numero(T.c1);
  cam(T.c3, V.conta, T.jogo - T.c3, 'none');
  tl.to(O.peso, { v: 0.55, duration: 1.2, ease: 'sine.inOut' }, T.c3);

  /* ================= 6,5 – 9,95 · Em jogo: o tempo corre, o batimento sobe no ponto e volta ================= */
  K.swap(tl, '#r-cont', '#r-jogo', T.jogo); soco(T.jogo, 1.09, 0, 0.6); luz(T.jogo); clarao(T.jogo, 0.2);
  tl.to('#r-escuro', { opacity: 0.36, duration: 0.3, ease: 'power2.out' }, T.jogo);
  cam(T.jogo, V.perto, T.ctl - T.jogo, 'power1.inOut');
  legenda('r-cp2', T.jogo + 0.02, T.jogo + 1.98);
  legenda('r-cp3', T.jogo + 2.02, T.jogo + 3.56);
  legenda('r-cp5', T.ctl + 0.10, C.dur - 0.08, 0.06);
  soco(T.jogo + 0.5, 1.03, 0, 0.4); soco(T.jogo + 1.0, 1.035, 0, 0.4);          // o coração batendo junto com a subida

  /* ================= 9,95 – 11,0 · controles: segura o Finalizar ================= */
  tl.set('#r-ctl', { opacity: 1 }, T.ctl);
  tl.fromTo('#r-ctl', { x: -416 }, { x: 0, duration: 0.36, ease: 'power3.out', immediateRender: false }, T.ctl);
  tl.fromTo('#r-jogo', { x: 0 }, { x: 416, duration: 0.36, ease: 'power3.out', immediateRender: false }, T.ctl);
  tl.set('#r-jogo', { opacity: 0 }, T.ctl + 0.36);
  // o dedo arrasta da esquerda para a direita (a página dos controles fica à esquerda)
  var a0 = w(110, 300), a1 = w(310, 300);
  tl.fromTo('#r-d4', { x: a0.x, y: a0.y, opacity: 0, scale: 1 }, { opacity: 1, duration: 0.1, ease: 'none', immediateRender: false }, T.ctl - 0.14);
  tl.to('#r-d4', { x: a1.x, duration: 0.3, ease: 'power2.inOut' }, T.ctl - 0.06);
  tl.to('#r-d4', { opacity: 0, scale: 1.3, duration: 0.16, ease: 'power2.out' }, T.ctl + 0.22);
  soco(T.ctl + 0.05, 1.03, 0); cam(T.ctl, V.ctl, 0.9, 'power2.inOut');
  // segura: o dedo pousa, a cápsula enche (como no app), solta quando o jogo salva
  var pf = w(208, 292);
  tl.fromTo('#r-d5', { x: pf.x + 30, y: pf.y + 54, opacity: 0, scale: 1.25 }, { x: pf.x, y: pf.y, opacity: 1, scale: 1, duration: F(9), ease: 'power3.out', immediateRender: false }, T.segura - 0.32);
  tl.to('#r-d5', { scale: 0.74, duration: F(4), ease: 'power2.out' }, T.segura);
  tl.fromTo('#r-fill', { scaleX: 0 }, { scaleX: 1, duration: T.salvo - T.segura - 0.03, ease: 'none', immediateRender: false }, T.segura);
  tl.to('#r-d5', { scale: 1.35, opacity: 0, duration: F(10), ease: 'power2.out' }, T.salvo - 0.02);

  /* ================= 11,0 – 12,5 · Jogo salvo ================= */
  K.swap(tl, '#r-ctl', '#r-salvo', T.salvo); soco(T.salvo, 1.08, 0, 0.6); luz(T.salvo); clarao(T.salvo, 0.24);
  tl.to('#r-escuro', { opacity: 0.5, duration: 0.5, ease: 'power2.out' }, T.salvo);
  reflexo(T.salvo + 0.1, 1.3);
  cam(T.salvo - 0.05, V.fim, C.dur - T.salvo + 0.05, 'none');
  tl.to(O.peso, { v: 0, duration: 0.7, ease: 'sine.inOut' }, C.dur - 0.75);                // termina de frente: a próxima cena começa na mesma pose

  /* ---------- o relógio da cena: UM escritor para tudo o que depende do tempo (seek para trás também acerta) ---------- */
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
  function hms(s) { var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h > 0 ? h + ':' + p2(m) + ':' + p2(x) : p2(m) + ':' + p2(x); }   // clockText() do ContentView.swift
  function poe(id, txt) { var e = $(id); if (e.textContent !== txt) e.textContent = txt; }
  var eT = gsap.parseEase('power2.inOut'), TOTAL = 4684, CORRE = 3.35,                       // 1h18min04s de jogo em 3,35 s de vídeo
    BPM = [[0, 112], [0.95, 171], [1.5, 174], [2.0, 172], [2.95, 127], [3.12, 146], [3.25, 136], [3.35, 143]];   // sobe no ponto, volta, e segue o jogo
  function bpmEm(x) {
    if (x <= 0) return BPM[0][1];
    for (var i = 1; i < BPM.length; i++) if (x <= BPM[i][0]) { var a = BPM[i - 1], b = BPM[i], p = (x - a[0]) / (b[0] - a[0]); p = p * p * (3 - 2 * p); return a[1] + (b[1] - a[1]) * p; }
    return BPM[BPM.length - 1][1];
  }
  var rel = { t: 0 };
  function pinta() {
    // os NÚMEROS só mudam na grade de 30 qps: o final sai de 240 qps com obturador (kit/cinema.sh) e número trocando dentro
    // do mesmo quadro vira dígito borrado/duplo. As faixas seguem o tempo contínuo (essas devem borrar).
    var tc = rel.t, t = Math.floor(tc * 30 + 1e-4) / 30, x = t - T.jogo, e = Math.round(TOTAL * eT(Math.max(0, Math.min(1, x / CORRE))));
    pintaFaixas(tc);
    poe('r-num', t < T.c2 ? '3' : t < T.c1 ? '2' : '1');
    poe('r-tempo', hms(e)); poe('r-bpm', Math.round(bpmEm(x)) + ' bpm'); poe('r-kcal', Math.round(512 * e / TOTAL) + ' kcal');
    poe('r-ctlt', hms(TOTAL + (t > T.ctl + 0.6 ? 1 : 0)));
    var hm = 18 * 60 + 24 + Math.floor(e / 60); poe('r-sys', Math.floor(hm / 60) + ':' + p2(hm % 60));   // 18:24 no começo, 19:42 no fim (1h18 depois)
  }
  pinta(); tl.fromTo(rel, { t: 0 }, { t: C.dur, duration: C.dur, ease: 'none', onUpdate: pinta }, 0);

  window.__timelines['relogio'] = tl;
})();
