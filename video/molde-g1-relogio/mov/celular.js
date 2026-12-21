/* CENA 2 · CELULAR (12,5–27 s) · v2 (21/12). Tempos em SEGUNDOS locais da cena (0 = 12,5 s do vídeo). Mexeu aqui → python3 junta.py.
   A 1ª metade do vídeo (cena 1) é calma; aqui é a VIRADA da referência A: planos curtos em CORTE SECO, nos tempos dela × 1,8, com a câmera
   da referência B dentro de cada plano (entra rápido e continua andando, soco no corte, macro da tela real).
   Roteiro: o jogo sai do relógio → celular (tela do JOGO) → os números → "9 s" do Reset → a jogadora (P&B) → o card do Reset →
   rola e toca em "Compartilhar no story" → Seu story (o sticker troca nos chips) → Trocar fundo → Escolher da galeria → a foto entra (a cor chega),
   arrasta e pinça → Abrir no Instagram → o sticker de perto → o story inteiro (mov/fecho.js começa IGUAL ao último quadro). */
(function () {
  var C = K.cena('celular'), tl = gsap.timeline({ paused: true }), R = K.r5(tl, C), F = K.F, $ = R.$, MUNDO = '#c-mundo';

  /* ---------- OS CORTES (s). Referência A × 1,8 − 12,5: 0,41 · 1,36 · 2,39 · 3,29 · 4,24 · 5,09 · 6,04 · 9,05 · 11,21 · 12,83 · 14,5 ---------- */
  /* Corte seco cai na GRADE de 30 qps (número do quadro dentro da cena), 1 ms antes da borda. O render final junta 8 subquadros
     por quadro (borrão de movimento): corte no meio de um quadro (3,25 s = quadro 97,5) vira um quadro com as duas imagens
     misturadas. Aconteceu em quatro cortes desta cena no primeiro render da v2. */
  function Q(q) { return q / 30 - 0.001; }
  var X = { cel: Q(15), cards: Q(45), nove: Q(75), gente: Q(98), card: Q(127), rola: Q(150), story: Q(180), foto: Q(270), perto: Q(336), cheio: Q(385) };
  /* ---------- o que acontece DENTRO dos planos (s) ---------- */
  var T = {
    pulso: 0.10,                              // o jogo sai do relógio
    compart: 5.70,                            // toque em "Compartilhar no story"
    sobe: 6.42, golpes: 7.0, batim: 7.5, resumo: 8.0, desce: 8.18,   // o sticker salta · um chip por batida · volta para a prévia
    trocar: 8.5, galeria: 8.93,               // "Trocar fundo": a folha sobe · "Escolher da galeria"
    pinca: 9.6, solta: 10.4,                  // dois dedos: arrasta e aumenta o sticker
    abrir: 10.85,                             // "Abrir no Instagram"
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
    rel:    { x: 540, y: 960, z: 1.22, cy: 1024 }, rel2: { x: 540, y: 960, z: 1.27, cy: 1024 },   // rel = V.fim de mov/relogio.js (a cena 1 termina aqui)
    cel0:   v(201, 268, 1.0, 1040), cel: v(201, 230, 0.79, 1040), cel2: v(201, 214, 0.70, 1040),     // o celular de herói: chega perto e abre
    cards0: v(201, 694, 0.82, 1050), cards: v(201, 702, 0.99, 1050), cards2: v(201, 706, 1.085, 1050),  // os quatro números (Duração · Golpes · FC · Calorias)
    nove0:  v(116, 291, 1.75, 1010), nove: v(95, 291, 2.2, 1010), nove2: v(95, 291, 2.46, 1010),   // entrada em x 116: a 1,75× com x 95 a borda do aparelho aparecia no 1º quadro    // macro: "9 s reset médio"
    barras: v(201, 470, 1.5, 1095), card: v(201, 419.5, 1.04, 1095), card2: v(201, 419.5, 0.97, 1095),   // das barras para o card inteiro
    rola0:  v(201, 600, 0.86, 1000), rola: v(201, 697, 1.04, 1000), rola2: v(201, 700, 1.10, 1000),    // o pé da tela: o botão no meio
    chips0: v(201, 520, 0.9, 1000), chips: v(201, 520, 1.0, 1000), chips2: v(201, 520, 1.09, 1000),                                  // sticker em cima, chips dentro da zona segura
    folha:  v(201, 640, 0.95), folha2: v(201, 640, 0.975),
    foto0:  v(201, 392, 0.9, 1010), foto: v(201, 392, 1.12, 1010), foto2: v(196, 396, 1.22, 1010),   // a prévia grande: a foto e o sticker abaixo da faixa da legenda
    abrir:  v(201, 560, 0.80, 930), abrir2: v(201, 563, 0.825, 930),
    perto0: v(164, 442.5, ZC * 1.35, 1096), perto1: v(152, 448, ZC * 1.56, 1090), perto: v(140, 476, ZC * 1.9, 1040),   // os três números do sticker; a câmera entra até o "9 s · Reset"
    cheio0: v(201, 383, ZC * 1.12), cheio: v(201, 383, ZC * 1.06), fim: v(201, 383, ZC * 1.03),   // o story inteiro, a câmera abrindo · fim = pose do último quadro (mov/fecho.js começa IGUAL)
  };
  function alvo(vw) { return R.alvo(vw); }
  gsap.set(MUNDO, alvo(V.rel));
  gsap.set('#c-cel', { scale: SP, x: 420 });                    // fora do quadro até o corte
  gsap.set('#c-amb', { opacity: 1, scale: 1.12, transformOrigin: '50% 45%' }); gsap.set('#c-escuro', { opacity: 0.5 });
  gsap.set('#c-story', { y: 874 }); gsap.set('#c-f2', { y: 362 }); gsap.set('#c-varre', { rotation: 16, x: -280 });
  var O = R.orbita({ peso: 0, id: 'c-orb' });

  /* ---------- ferramentas ---------- */
  function soco(t, f, d) { tl.fromTo('#c-kick', { scale: f || 1.045 }, { scale: 1, duration: d || 0.45, ease: 'expo.out', immediateRender: false }, t); }
  function clarao(t, a) { tl.fromTo('#c-clarao', { opacity: a }, { opacity: 0, duration: 0.3, ease: 'power2.out', immediateRender: false }, t); }
  function aperta(sel, t, a) { tl.fromTo(sel, { opacity: a || 0.36 }, { opacity: 0, duration: 0.42, ease: 'power2.out', immediateRender: false }, t); }
  function legenda(id, t, ate, passo) {
    passo = passo == null ? 0.09 : passo;
    var ws = document.querySelectorAll('#' + id + ' i'), n = ws.length, cheio = (ate - 0.16) - (t + (n - 1) * passo + 0.11);
    if (cheio + 0.001 < n / 3 + 0.5) throw new Error('legenda #' + id + ' fica ' + cheio.toFixed(2) + ' s; precisa de ' + (n / 3 + 0.5).toFixed(2) + ' s');
    ws.forEach(function (el, i) { tl.fromTo(el, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.32, ease: 'expo.out', immediateRender: false }, t + i * passo); });
    tl.to('#' + id, { opacity: 0, duration: 0.16, ease: 'power1.in' }, ate - 0.16);
  }
  /* PLANO: [corte, fim da chegada, vista de entrada, vista de chegada, vista do fim do plano, curva]. Corte seco = a câmera PULA para a vista de
     entrada, chega rápido (15–25% de zoom em ~0,4 s) e segue andando devagar na MESMA direção até o corte seguinte (nunca parada).
     Sem soco() no corte: o soco assenta para fora e ANULA a chegada de um plano que aproxima (soco 1,08 × entrada 0,90 = 0,97: a chegada de 11% virava 3%).
     O soco fica só nos toques. */
  function plano(t0, t1, t2, v0, v1, v2, e) {
    tl.fromTo(MUNDO, alvo(v0), Object.assign(alvo(v1), { duration: t1 - t0, ease: e || 'expo.out', immediateRender: false, force3D: false }), t0);
    if (v2) tl.to(MUNDO, Object.assign(alvo(v2), { duration: t2 - t1, ease: 'none', force3D: false }), t1);
  }
  function cam(t0, t1, vw, e) { tl.to(MUNDO, Object.assign(alvo(vw), { duration: t1 - t0, ease: e || 'power3.inOut', force3D: false }), t0); }
  function balanco(t, p) { tl.set(O.peso, { v: p }, t); }      // o balanço 3D do aparelho: 0 nos macros (com perspective a tela sai mole acima de 1,5×)
  tl.fromTo('#c-amb', { scale: 1.12 }, { scale: 1.3, duration: C.dur, ease: 'none', immediateRender: false }, 0);

  /* ================= 0,0 – 0,5 · RELÓGIO: o jogo sai do relógio ================= */
  legenda('c-cp4', 0.08, 2.45, 0.06);
  cam(0, X.cel, V.rel2, 'none');
  var w0 = { x: 540, y: 960 }, p1 = c(201, 437);
  tl.fromTo('#c-wp', { opacity: 0.34 }, { opacity: 0, duration: 0.36, ease: 'power2.out', immediateRender: false }, T.pulso - 0.04);
  tl.fromTo('#c-anel1', { x: w0.x, y: w0.y, scale: 0.3, opacity: 0.9 }, { scale: 1.9, opacity: 0, duration: 0.4, ease: 'power2.out', immediateRender: false }, T.pulso - 0.04);
  tl.fromTo('#c-pulso', { x: w0.x, y: w0.y, scale: 0.4, opacity: 0 }, { opacity: 1, scale: 1, duration: 0.07, ease: 'none', immediateRender: false }, T.pulso);
  tl.to('#c-pulso', { x: w0.x + 640, y: w0.y - 120, duration: X.cel - T.pulso - 0.07, ease: 'power2.in' }, T.pulso + 0.07);   // sai pela direita: o corte pega o voo
  soco(T.pulso, 1.035, 0.4);

  /* ================= 0,5 – 1,5 · CORTE · o celular: a tela acende no JOGO ================= */
  tl.set(['#c-pulso', '#c-anel1', '#c-rel', '#c-luz'], { opacity: 0 }, X.cel);
  tl.set('#c-cel', { x: 0 }, X.cel);
  tl.set('#c-escuro', { opacity: 0.74 }, X.cel);
  tl.set('#c-topo2', { opacity: 1 }, X.cel);                    // a faixa da legenda fica forte enquanto o celular está no quadro
  plano(X.cel, 0.92, X.cards, V.cel0, V.cel, V.cel2);
  balanco(X.cel, 0.4);
  tl.set('#c-apag', { opacity: 0 }, X.cel);                     // a tela já acesa no quadro do corte
  tl.fromTo('#c-anel2', { x: p1.x, y: p1.y, scale: 0.4, opacity: 0.9 }, { scale: 3.4, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, X.cel);
  tl.fromTo('#c-luz2', { opacity: 0.75 }, { opacity: 0.3, duration: 0.7, ease: 'power2.out', immediateRender: false }, X.cel);
  clarao(X.cel, 0.2);

  /* ================= 1,5 – 2,5 · CORTE · os números do jogo (captura em 8×) ================= */
  plano(X.cards, 1.9, X.nove, V.cards0, V.cards, V.cards2);
  tl.set('#c-topo3', { opacity: 1 }, X.cards);                  // macro: faixa preta cheia atrás da legenda (o que sobe some limpo)
  balanco(X.cards, 0);

  /* ================= 2,5 – 3,25 · CORTE · macro: "9 s reset médio" ================= */
  legenda('c-cp5', X.nove, 5.20, 0.05);
  tl.set(['#c-foco', '#c-fsomb', '#c-j1'], { opacity: 1 }, X.nove);
  tl.set('#c-dim', { opacity: 0.92 }, X.nove);
  plano(X.nove, 2.86, X.gente, V.nove0, V.nove, V.nove2);

  /* ================= 3,25 – 4,25 · CORTE · quem joga (foto autorizada, em P&B): a câmera empurra ================= */
  tl.set('#c-gente', { opacity: 1 }, X.gente);
  tl.fromTo('#c-gimg', { scale: 1 }, { scale: 1.09, duration: 0.35, ease: 'expo.out', immediateRender: false }, X.gente);
  tl.to('#c-gimg', { scale: 1.2, duration: X.card - X.gente - 0.35, ease: 'none' }, X.gente + 0.35);
  tl.set('#c-gente', { opacity: 0 }, X.card);

  /* ================= 4,25 – 5,0 · CORTE · das barras para o card do Reset inteiro ================= */
  tl.set('#c-j1', { opacity: 0 }, X.card);
  tl.set('#c-dim', { opacity: 0.76 }, X.card);
  plano(X.card, 4.7, X.rola, V.barras, V.card, V.card2);
  tl.fromTo(['#c-foco', '#c-fsomb'], { scale: 1 }, { scale: 1.035, duration: 0.5, ease: 'expo.out', immediateRender: false }, X.card);
  tl.fromTo('#c-varre', { x: -280 }, { x: 540, duration: 0.66, ease: 'sine.inOut', immediateRender: false }, X.card + 0.06);   // uma luz passa pelas barras

  /* ================= 5,0 – 6,0 · CORTE · rola até o fim e toca em "Compartilhar no story" ================= */
  legenda('c-cp6', 5.24, T.trocar - 0.04, 0.06);
  tl.set(['#c-foco', '#c-fsomb', '#c-dim', '#c-topo3'], { opacity: 0 }, X.rola);
  plano(X.rola, 5.52, X.story, V.rola0, V.rola, V.rola2, 'power3.out');
  balanco(X.rola, 0.3);
  tl.to('#c-rolo', { y: -740, duration: 0.5, ease: 'power3.inOut' }, X.rola + 0.02);
  R.toque('#c-d1', T.compart, c(201, 800), { antes: 0.3 }); aperta('#c-pb', T.compart, 0.4); soco(T.compart, 1.045, 0.4);
  tl.set('#c-story', { opacity: 1 }, T.compart + 0.05);         // o app responde ao toque: "Seu story" sobe (o corte seguinte já pega a tela inteira)
  tl.to('#c-story', { y: 0, duration: 0.24, ease: 'power3.out' }, T.compart + 0.05);

  /* ================= 6,0 – 9,0 · CORTE · Seu story: o sticker troca a cada chip · Trocar fundo ================= */
  tl.set('#c-jogo', { opacity: 0 }, X.story);
  plano(X.story, 6.4, T.desce, V.chips0, V.chips, V.chips2);
  cam(T.desce, 8.58, V.folha); cam(8.58, X.foto, V.folha2, 'none');
  // o sticker salta da prévia (2×) para dar para ler; a cada chip, troca a tela de baixo (o chip aceso é o da captura) e o sticker grande
  var GR = 2.0;
  tl.set('#c-stk', { opacity: 1 }, T.sobe);
  tl.to('#c-prev .sk', { scale: GR, y: 40, duration: 0.4, ease: 'expo.out' }, T.sobe);                 // 40 pt para baixo: o logo fica fora da faixa da legenda
  tl.to('#c-pdim', { opacity: 0.96, duration: 0.3, ease: 'power1.out' }, T.sobe);                      // apaga a prévia (e o sticker pequeno) atrás do grande
  function chip(dedo, flash, sai, entra, gsai, gentra, t, p) {
    R.toque(dedo, t, c(p[0], p[1]), { antes: 0.4 }); aperta(flash, t);
    K.swap(tl, sai, entra, t + 0.03); K.swap(tl, gsai, gentra, t + 0.03);
    tl.fromTo(gentra, { scale: GR * 1.14 }, { scale: GR, duration: 0.24, ease: 'expo.out', immediateRender: false }, t + 0.03);
    soco(t + 0.03, 1.05, 0.4);
  }
  chip('#c-d2', '#c-ch2', '#c-s1', '#c-s2', '#c-stk', '#c-stk2', T.golpes, [195, 677]);
  chip('#c-d3', '#c-ch3', '#c-s2', '#c-s3', '#c-stk2', '#c-stk3', T.batim, [335, 677]);
  chip('#c-d4', '#c-ch1', '#c-s3', '#c-s1', '#c-stk3', '#c-stk', T.resumo, [55, 677]);
  tl.to('#c-prev .sk', { scale: 1, y: 0, duration: 0.22, ease: 'power2.inOut' }, T.desce);          // volta para a prévia antes de trocar o fundo
  tl.to('#c-pdim', { opacity: 0, duration: 0.22, ease: 'power1.inOut' }, T.desce);
  // Trocar fundo → Escolher da galeria
  legenda('c-cp7', T.trocar + 0.02, X.perto - 0.03, 0.06);
  R.toque('#c-d5', T.trocar, c(48, 813), { antes: 0.34 }); aperta('#c-pt', T.trocar, 0.3);
  tl.to('#c-f1', { opacity: 0.476, duration: 0.26, ease: 'power1.out' }, T.trocar + 0.03);     // 0,476 = o escurecimento medido na captura da folha
  tl.set('#c-f2', { opacity: 1 }, T.trocar + 0.03);
  tl.to('#c-f2', { y: 0, duration: 0.34, ease: 'expo.out' }, T.trocar + 0.03);
  soco(T.trocar + 0.03, 1.035, 0.4);
  R.toque('#c-d6', T.galeria, c(214, 705), { antes: 0.3 }); aperta('#c-pg', T.galeria, 0.24);

  /* ================= 9,0 – 11,25 · CORTE · a foto entra (a cor chega) · dois dedos arrastam e aumentam o sticker · Abrir no Instagram ================= */
  tl.set(['#c-f1', '#c-f2'], { opacity: 0 }, X.foto);
  K.swap(tl, '#c-s1', '#c-s4', X.foto);
  plano(X.foto, 9.5, T.solta + 0.02, V.foto0, V.foto, V.foto2);
  cam(T.solta + 0.02, T.abrir + 0.03, V.abrir); cam(T.abrir + 0.03, X.perto, V.abrir2, 'none');
  clarao(X.foto, 0.3);
  var s0 = c(201.01, 466.62), DX = -76.01, DY = -61.62, s1 = c(201.01 + DX, 466.62 + DY), ESC = 1.7,     // o sticker vai para (125, 405) pt e cresce 1,7× (os mesmos números em mov/fecho.js)
    ux = 0.5, uy = -0.866, dA = 21 * PT, dB = 44 * PT;
  [['#c-pz1', 1], ['#c-pz2', -1]].forEach(function (d) {
    var sel = d[0], k = d[1];
    tl.fromTo(sel, { x: s0.x + k * ux * dA + 24, y: s0.y + k * uy * dA + 44, opacity: 0, scale: 1.2 },
      { x: s0.x + k * ux * dA, y: s0.y + k * uy * dA, opacity: 1, scale: 0.8, duration: 0.24, ease: 'power3.out', immediateRender: false }, T.pinca - 0.28);
    tl.to(sel, { x: s1.x + k * ux * dB, y: s1.y + k * uy * dB, duration: T.solta - T.pinca, ease: 'power2.inOut' }, T.pinca);
    tl.to(sel, { opacity: 0, scale: 1.3, duration: 0.2, ease: 'power2.out' }, T.solta + 0.02);
  });
  tl.to('#c-stk', { x: DX, y: DY, scale: ESC, duration: T.solta - T.pinca, ease: 'power2.inOut' }, T.pinca);
  R.toque('#c-d7', T.abrir, c(201, 813), { antes: 0.34 }); aperta('#c-pa', T.abrir, 0.3); soco(T.abrir, 1.045, 0.4);

  /* ================= 11,25 – 12,75 · CORTE · dentro do story: o sticker de perto, a câmera entra até o Reset ================= */
  legenda('c-cp8', X.perto, 14.36, 0.06);
  tl.set('#c-frente', { opacity: 0 }, X.perto);
  tl.set('#c-limpo', { opacity: 1 }, X.perto);                  // somem as marcações do app: fica só a foto e o sticker
  tl.set('#c-prev', { borderRadius: 0 }, X.perto);
  tl.set('#c-topo3', { opacity: 1 }, X.perto);
  balanco(X.perto, 0);                                          // de frente: a prévia enche o quadro certinho
  plano(X.perto, 11.6, X.cheio, V.perto0, V.perto1, V.perto);

  /* ================= 12,75 – 14,5 · CORTE · o story inteiro ================= */
  tl.set(['#c-topo2', '#c-topo3'], { opacity: 0 }, X.cheio);
  plano(X.cheio, 13.28, C.dur, V.cheio0, V.cheio, V.fim);
  clarao(X.cheio, 0.2);
  tl.to('#c-topo', { opacity: 0, duration: 0.3, ease: 'power1.inOut' }, C.dur - 0.32);            // o story fica limpo para o fecho (o logo do sticker no branco cheio)

  window.__timelines['celular'] = tl;
})();
