/* CENA 2 · CELULAR (12,5–27 s). Tempos em SEGUNDOS locais da cena (0 = 12,5 s do vídeo). Mexeu aqui → python3 junta.py.
   O jogo sai do relógio e chega no celular; daí é o caminho de verdade no app: JOGO (card do Reset) → Compartilhar no story →
   Seu story (o sticker troca nos chips) → Trocar fundo → Escolher da galeria → arrasta e pinça → Abrir no Instagram → story em tela cheia.
   A câmera anda o tempo todo; cada toque cai numa batida (0,5 s). */
(function () {
  var C = K.cena('celular'), tl = gsap.timeline({ paused: true }), R = K.r5(tl, C), F = K.F, $ = R.$, MUNDO = '#c-mundo';

  /* ---------- QUANDO (s): mude aqui para reordenar ---------- */
  var T = {
    pulso: 0.5, chega: 1.0,                 // o jogo sai do relógio · chega no celular (a tela acende no JOGO)
    reset: 2.5,                             // o card do Reset salta da tela (fica até 4,7)
    rola: 5.0, compart: 6.0, story: 6.1,    // rola até o fim · toque em "Compartilhar no story" · "Seu story" sobe
    golpes: 7.0, batim: 7.5, resumo: 8.0,   // um chip por batida: o sticker troca
    trocar: 8.5,                            // toque em "Trocar fundo": a folha sobe
    galeria: 9.5, foto: 9.6,                // toque em "Escolher da galeria" · a foto entra atrás do sticker
    pinca: 10.4, solta: 11.3,               // dois dedos: arrasta e aumenta o sticker
    abrir: 12.0, cheio: 12.75,              // toque em "Abrir no Instagram" · a prévia enche o quadro
  };

  /* ---------- ONDE ----------
     Relógio: igual à cena 1 (centro em 540, 960 do mundo). Celular: imagem 1800×3300 a 0,9, canto em (772,3; −335);
     a tela começa no px (297, 339) da imagem e 1 pt do app (402×874) = 3 px da imagem = 2,7 px do mundo. */
  var SP = 0.9, PX0 = 772.3, PY0 = -335, PT = 3 * SP;
  function c(px, py) { return { x: PX0 + (297 + 3 * px) * SP, y: PY0 + (339 + 3 * py) * SP }; }
  // vista: o ponto (px, py) da TELA do app vai para (540, cy) do quadro com zoom z
  function v(px, py, z, cy) { var p = c(px, py); return { x: p.x, y: p.y, z: z, cy: cy == null ? 960 : cy }; }
  var ZC = 1920 / (524 * PT);                                   // zoom em que a prévia do story (295×524 pt) enche o quadro
  var V = {
    rel:    { x: 540, y: 960, z: 1.22, cy: 1024 },              // = V.fim de mov/relogio.js (a cena 1 termina aqui)
    par:    { x: 1181.5, y: 1100, z: 0.46, cy: 1100 },          // relógio e celular juntos
    par2:   { x: 1181.5, y: 1100, z: 0.475, cy: 1100 },
    cel:    v(201, 218, 0.70, 1040), cel2: v(201, 232, 0.73, 1040),   // o celular de herói (topo do aparelho logo abaixo da legenda)
    reset:  v(201, 419.5, 1.0, 1050), reset2: v(201, 419.5, 1.05, 1050),   // o card do Reset no meio do quadro
    rola:   v(201, 697, 1.08, 1000), rola2: v(201, 700, 1.11, 1000),         // o pé da tela: o botão no meio (o card "Quem jogou", com avatar vazio, fica na faixa escura)
    chips:  v(201, 520, 1.04, 1000), chips2: v(201, 520, 1.075, 1000),     // sticker em cima, chips dentro da zona segura
    folha:  v(201, 640, 0.95), folha2: v(201, 640, 0.98),
    foto:   v(201, 383, 0.86, 1120), foto2: v(190, 383, 0.91, 1120),
    abrir:  v(201, 560, 0.80, 930),
    cheio:  v(201, 383, ZC), fim: v(201, 383, ZC * 1.04),       // a prévia enche o quadro · pose do último quadro (mov/fecho.js começa IGUAL)
  };
  function alvo(vw) { return R.alvo(vw); }
  function cam(t, vw, d, e) { tl.to(MUNDO, Object.assign(alvo(vw), { duration: d, ease: e || 'power3.inOut', force3D: false }), t); }
  gsap.set(MUNDO, alvo(V.rel));
  gsap.set('#c-cel', { scale: SP, x: 420 });
  gsap.set('#c-amb', { opacity: 1, scale: 1.12, transformOrigin: '50% 45%' }); gsap.set('#c-escuro', { opacity: 0.5 });
  gsap.set('#c-story', { y: 874 }); gsap.set('#c-f2', { y: 362 }); gsap.set('#c-varre', { rotation: 16, x: -280 });
  var O = R.orbita({ peso: 0, id: 'c-orb' });

  /* ---------- ferramentas (as mesmas da cena 1) ---------- */
  function soco(t, f, d) { tl.fromTo('#c-kick', { scale: f || 1.045 }, { scale: 1, duration: d || 0.45, ease: 'expo.out', immediateRender: false }, t); }
  function clarao(t, a) { tl.fromTo('#c-clarao', { opacity: a }, { opacity: 0, duration: 0.34, ease: 'power2.out', immediateRender: false }, t); }
  function aperta(sel, t, a) { tl.fromTo(sel, { opacity: a || 0.36 }, { opacity: 0, duration: 0.42, ease: 'power2.out', immediateRender: false }, t); }
  function legenda(id, t, ate, passo) {
    passo = passo == null ? 0.09 : passo;
    var ws = document.querySelectorAll('#' + id + ' i'), n = ws.length, cheio = (ate - 0.16) - (t + (n - 1) * passo + 0.11);
    if (cheio + 0.001 < n / 3 + 0.5) throw new Error('legenda #' + id + ' fica ' + cheio.toFixed(2) + ' s; precisa de ' + (n / 3 + 0.5).toFixed(2) + ' s');
    ws.forEach(function (el, i) { tl.fromTo(el, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.32, ease: 'expo.out', immediateRender: false }, t + i * passo); });
    tl.to('#' + id, { opacity: 0, duration: 0.16, ease: 'power1.in' }, ate - 0.16);
  }

  /* ---------- a câmera: uma lista, um movimento atrás do outro (nunca dois ao mesmo tempo, nunca parada) ---------- */
  [
    [0.00, 0.60, V.par, 'power3.inOut'], [0.60, 1.00, V.par2, 'none'],
    [1.00, 1.90, V.cel, 'power3.inOut'], [1.90, 2.50, V.cel2, 'none'],
    [2.50, 3.05, V.reset, 'expo.out'], [3.05, 4.95, V.reset2, 'none'],
    [4.95, 5.60, V.rola, 'power2.inOut'], [5.60, 6.10, V.rola2, 'none'],
    [6.10, 6.90, V.chips, 'power3.inOut'], [6.90, 8.05, V.chips2, 'none'],
    [8.05, 8.60, V.folha, 'power3.inOut'], [8.60, 9.55, V.folha2, 'none'],
    [9.55, 10.30, V.foto, 'power3.inOut'], [10.30, 11.35, V.foto2, 'none'],
    [11.35, 11.95, V.abrir, 'power3.inOut'],
    [12.05, T.cheio, V.cheio, 'power3.inOut'], [T.cheio, C.dur, V.fim, 'none'],
  ].forEach(function (m) { cam(m[0], m[2], m[1] - m[0], m[3]); });
  tl.fromTo('#c-amb', { scale: 1.12 }, { scale: 1.3, duration: C.dur, ease: 'none', immediateRender: false }, 0);
  tl.to('#c-escuro', { opacity: 0.74, duration: 0.9, ease: 'power1.inOut' }, T.chega);
  tl.to('#c-topo2', { opacity: 1, duration: 0.7, ease: 'power1.inOut' }, T.chega + 0.1);        // a faixa da legenda fica forte enquanto o celular está no quadro
  tl.to('#c-topo2', { opacity: 0, duration: 0.45, ease: 'power1.inOut' }, T.abrir + 0.1);
  tl.to(O.peso, { v: 0.32, duration: 1.0, ease: 'sine.inOut' }, 1.2);
  tl.to(O.peso, { v: 0, duration: 0.5, ease: 'sine.inOut' }, 11.4);                 // de frente para a prévia encher o quadro certinho

  /* ================= 0,0 – 2,5 · o jogo sai do relógio e chega no celular ================= */
  legenda('c-cp4', 0.10, 2.45, 0.06);
  tl.to('#c-cel', { x: 0, duration: 0.7, ease: 'power3.out' }, 0);
  var w0 = { x: 540, y: 960 }, p1 = c(201, 437), vai = T.chega - T.pulso - 0.06;
  tl.fromTo('#c-wp', { opacity: 0.3 }, { opacity: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, T.pulso - 0.05);
  tl.fromTo('#c-anel1', { x: w0.x, y: w0.y, scale: 0.3, opacity: 0.9 }, { scale: 1.8, opacity: 0, duration: 0.5, ease: 'power2.out', immediateRender: false }, T.pulso - 0.05);
  tl.fromTo('#c-pulso', { x: w0.x, y: w0.y, scale: 0.4, opacity: 0 }, { opacity: 1, scale: 1, duration: 0.08, ease: 'none', immediateRender: false }, T.pulso - 0.02);
  tl.to('#c-pulso', { x: p1.x, duration: vai, ease: 'power2.inOut' }, T.pulso + 0.06);
  tl.to('#c-pulso', { y: w0.y - 170, duration: vai / 2, ease: 'sine.out' }, T.pulso + 0.06);
  tl.to('#c-pulso', { y: p1.y, duration: vai / 2, ease: 'sine.in' }, T.pulso + 0.06 + vai / 2);
  tl.to('#c-pulso', { opacity: 0, scale: 2.4, duration: 0.14, ease: 'power2.out' }, T.chega);
  // chegou: a tela acende no JOGO
  tl.to('#c-apag', { opacity: 0, duration: 0.24, ease: 'power2.out' }, T.chega);
  tl.fromTo('#c-anel2', { x: p1.x, y: p1.y, scale: 0.4, opacity: 0.9 }, { scale: 3.4, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, T.chega);
  tl.fromTo('#c-luz2', { opacity: 0.7 }, { opacity: 0.3, duration: 0.7, ease: 'power2.out', immediateRender: false }, T.chega);
  soco(T.pulso, 1.03, 0.4); soco(T.chega, 1.07, 0.6);

  /* ================= 2,5 – 5,0 · o Reset: o card salta da tela ================= */
  legenda('c-cp5', T.reset, 5.20, 0.06);
  tl.set(['#c-foco', '#c-fsomb'], { opacity: 1 }, T.reset);
  tl.fromTo(['#c-foco', '#c-fsomb'], { scale: 1 }, { scale: 1.035, duration: 0.5, ease: 'expo.out', immediateRender: false }, T.reset);
  tl.to('#c-dim', { opacity: 0.74, duration: 0.4, ease: 'power2.out' }, T.reset);          // forte: some o resto da tela, fica o Reset
  soco(T.reset, 1.05, 0.5);
  tl.to('#c-varre', { x: 540, duration: 1.2, ease: 'sine.inOut' }, T.reset + 0.9);      // uma luz passa pelas barras
  soco(T.reset + 1.0, 1.022, 0.4); soco(T.reset + 2.0, 1.022, 0.4);
  tl.to(['#c-foco', '#c-fsomb'], { scale: 1, duration: 0.24, ease: 'power2.inOut' }, T.rola - 0.3);
  tl.to('#c-dim', { opacity: 0, duration: 0.24, ease: 'power1.inOut' }, T.rola - 0.3);
  tl.set(['#c-foco', '#c-fsomb'], { opacity: 0 }, T.rola - 0.05);

  /* ================= 5,0 – 6,1 · rola até o fim e toca em "Compartilhar no story" ================= */
  tl.to('#c-rolo', { y: -740, duration: 0.65, ease: 'power3.inOut' }, T.rola + 0.03);
  R.toque('#c-d1', T.compart, c(201, 800), { antes: 0.36 }); aperta('#c-pb', T.compart, 0.4); soco(T.compart, 1.035);

  /* ================= 6,1 – 8,4 · Seu story: o sticker troca a cada chip ================= */
  legenda('c-cp6', 5.24, T.trocar - 0.04, 0.06);          // entra já na rolagem: sem buraco de título até o "Seu story"
  tl.set('#c-story', { opacity: 1 }, T.story);
  tl.to('#c-story', { y: 0, duration: 0.45, ease: 'expo.out' }, T.story);
  tl.set('#c-jogo', { opacity: 0 }, T.story + 0.5);
  // o sticker salta da prévia (2×) para dar para ler; a cada chip, troca a tela de baixo (o chip aceso é o da captura) e o sticker grande
  var SOBE = T.story + 0.45, DESCE = T.resumo + 0.3, GR = 2.0;
  tl.set('#c-stk', { opacity: 1 }, SOBE);
  tl.to('#c-prev .sk', { scale: GR, y: 40, duration: 0.4, ease: 'expo.out' }, SOBE);                 // 40 pt para baixo: o logo fica fora da faixa da legenda
  tl.to('#c-pdim', { opacity: 0.96, duration: 0.3, ease: 'power1.out' }, SOBE);                          // apaga a prévia (e o sticker pequeno) atrás do grande
  function chip(dedo, flash, sai, entra, gsai, gentra, t, p) {
    R.toque(dedo, t, c(p[0], p[1]), { antes: 0.4 }); aperta(flash, t);
    K.swap(tl, sai, entra, t + 0.03); K.swap(tl, gsai, gentra, t + 0.03);
    tl.fromTo(gentra, { scale: GR * 1.12 }, { scale: GR, duration: 0.24, ease: 'expo.out', immediateRender: false }, t + 0.03);
    soco(t + 0.03, 1.04, 0.4);
  }
  chip('#c-d2', '#c-ch2', '#c-s1', '#c-s2', '#c-stk', '#c-stk2', T.golpes, [195, 677]);
  chip('#c-d3', '#c-ch3', '#c-s2', '#c-s3', '#c-stk2', '#c-stk3', T.batim, [335, 677]);
  chip('#c-d4', '#c-ch1', '#c-s3', '#c-s1', '#c-stk3', '#c-stk', T.resumo, [55, 677]);
  tl.to('#c-prev .sk', { scale: 1, y: 0, duration: 0.22, ease: 'power2.inOut' }, DESCE);          // volta para a prévia antes de trocar o fundo
  tl.to('#c-pdim', { opacity: 0, duration: 0.22, ease: 'power1.inOut' }, DESCE);

  /* ================= 8,5 – 9,6 · Trocar fundo → Escolher da galeria ================= */
  R.toque('#c-d5', T.trocar, c(48, 813), { antes: 0.4 }); aperta('#c-pt', T.trocar, 0.3);
  tl.to('#c-f1', { opacity: 0.476, duration: 0.3, ease: 'power1.out' }, T.trocar + 0.04);     // 0,476 = o escurecimento medido na captura da folha
  tl.set('#c-f2', { opacity: 1 }, T.trocar + 0.04);
  tl.to('#c-f2', { y: 0, duration: 0.42, ease: 'expo.out' }, T.trocar + 0.04);
  soco(T.trocar + 0.04, 1.03, 0.4);
  R.toque('#c-d6', T.galeria, c(214, 705), { antes: 0.45 }); aperta('#c-pg', T.galeria, 0.22);
  tl.to('#c-f2', { y: 362, duration: 0.26, ease: 'power2.in' }, T.galeria + 0.08);
  tl.to('#c-f1', { opacity: 0, duration: 0.3, ease: 'power1.inOut' }, T.galeria + 0.1);
  tl.set('#c-f2', { opacity: 0 }, T.galeria + 0.36);

  /* ================= 9,6 – 11,9 · a foto entra (a cor chega) · dois dedos arrastam e aumentam o sticker ================= */
  legenda('c-cp7', T.trocar + 0.02, 11.92, 0.06);                  // cobre a folha "Fundo do story" e a foto
  K.swap(tl, '#c-s1', '#c-s4', T.foto);
  clarao(T.foto, 0.16); soco(T.foto, 1.06, 0.6);
  var s0 = c(201.01, 466.62), DX = -76.01, DY = -61.62, s1 = c(201.01 + DX, 466.62 + DY), ESC = 1.7,     // o sticker vai para (125, 405) pt e cresce 1,7× (os mesmos números em mov/fecho.js)
    ux = 0.5, uy = -0.866, dA = 21 * PT, dB = 44 * PT;
  [['#c-pz1', 1], ['#c-pz2', -1]].forEach(function (d) {
    var sel = d[0], k = d[1];
    tl.fromTo(sel, { x: s0.x + k * ux * dA + 24, y: s0.y + k * uy * dA + 44, opacity: 0, scale: 1.2 },
      { x: s0.x + k * ux * dA, y: s0.y + k * uy * dA, opacity: 1, scale: 0.8, duration: 0.26, ease: 'power3.out', immediateRender: false }, T.pinca - 0.32);
    tl.to(sel, { x: s1.x + k * ux * dB, y: s1.y + k * uy * dB, duration: T.solta - T.pinca, ease: 'power2.inOut' }, T.pinca);
    tl.to(sel, { opacity: 0, scale: 1.3, duration: 0.2, ease: 'power2.out' }, T.solta + 0.02);
  });
  tl.to('#c-stk', { x: DX, y: DY, scale: ESC, duration: T.solta - T.pinca, ease: 'power2.inOut' }, T.pinca);

  /* ================= 12,0 – 14,5 · Abrir no Instagram: a prévia enche o quadro e vira o story ================= */
  legenda('c-cp8', 12.25, 14.36, 0.06);
  R.toque('#c-d7', T.abrir, c(201, 813), { antes: 0.4 }); aperta('#c-pa', T.abrir, 0.3); soco(T.abrir, 1.04, 0.5);
  tl.to('#c-frente', { opacity: 0, duration: 0.3, ease: 'power1.inOut' }, T.abrir + 0.1);
  tl.to('#c-limpo', { opacity: 1, duration: 0.3, ease: 'power1.inOut' }, T.abrir + 0.2);       // somem as marcações do app: fica só a foto e o sticker
  tl.to('#c-prev', { borderRadius: 0, duration: 0.3, ease: 'power1.in' }, T.abrir + 0.36);
  clarao(T.cheio - 0.1, 0.1);
  tl.to('#c-topo', { opacity: 0, duration: 0.3, ease: 'power1.inOut' }, C.dur - 0.32);            // o story fica limpo para o fecho (o logo do sticker no branco cheio)

  window.__timelines['celular'] = tl;
})();
