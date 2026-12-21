/* ============================================================================
   RODADA 4 · helpers. Carregar DEPOIS do kit.js. Regras: BRIEF.md "RODADA 4"; uso: kit/LEIA.md "Rodada 4".
   Coordenadas: tudo em px do quadro (1080×1920) dentro do .mundo; K.pt / K.rpt convertem ponto da tela do app.
   ========================================================================== */
(function () {
  'use strict';
  var K = window.K, F = K.F;
  function opt(o, k, d) { return o && o[k] != null ? o[k] : d; }

  /* ---------- geometria do celular ---------- */
  K.FONE = { x: 220, y: 436, w: 640, h: 1391, s: 640 / 402 };
  /** ponto da captura (402×874 pt) → px no quadro */
  K.pt = function (x, y) { return { x: K.FONE.x + x * K.FONE.s, y: K.FONE.y + y * K.FONE.s }; };
  /** retângulo {x,y,w,h} em pontos (dos meta.json) → px no quadro; r = raio em pontos */
  K.rpt = function (r, raio) { var p = K.pt(r.x, r.y); return { x: p.x, y: p.y, w: r.w * K.FONE.s, h: r.h * K.FONE.s, r: (raio || 0) * K.FONE.s }; };

  /* ---------- texto com tempo de leitura garantido ---------- */
  /** segundos mínimos de leitura: 1 s a cada 3 palavras + 0,5 s */
  K.leitura = function (txt) { return String(txt).trim().split(/\s+/).filter(Boolean).length / 3 + 0.5; };
  /**
   * Frase de uma linha: entra inteira (10 quadros), fica, sai (8 quadros). `ate` = instante em que ela já saiu.
   * QUEBRA de propósito se o tempo cheio na tela for menor que K.leitura(): aumente o tempo ou corte palavras.
   *   K.frase(tl, '#f1', C.b(0), C.b(5))      // opções: { min: segundos } só para exigir MAIS que a regra
   */
  K.frase = function (tl, sel, t, ate, o) {
    var el = K.arr(sel)[0]; if (!el) throw new Error('r4: frase sem elemento ' + sel);
    var txt = el.textContent, e = F(10), s = F(8), cheio = ate - s - (t + e), min = Math.max(K.leitura(txt), opt(o, 'min', 0));
    if (cheio + 0.001 < min) throw new Error('r4: "' + txt.trim() + '" fica ' + cheio.toFixed(2) + ' s legível; precisa de ' + min.toFixed(2) + ' s');
    tl.fromTo(sel, { opacity: 0, y: 22, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: e, ease: 'power3.out', immediateRender: false }, t);
    if (!opt(o, 'fica', false)) tl.to(sel, { opacity: 0, y: -16, filter: 'blur(6px)', duration: s, ease: 'power2.in' }, ate - s);
    return tl;
  };
  /** Contador no canto: K.contador(tl, '#ct', ['1/6','2/6',…], [t1, t2, …], fim) */
  K.contador = function (tl, sel, textos, ts, fim) {
    var host = K.arr(sel)[0];
    textos.forEach(function (x, i) {
      var s = document.createElement('span'); s.textContent = x; host.appendChild(s);
      tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: F(6), ease: 'none', immediateRender: false }, ts[i]);
      tl.to(s, { opacity: 0, duration: F(6), ease: 'none' }, (i + 1 < ts.length ? ts[i + 1] : fim) - F(6));
    });
    return tl;
  };

  /* ---------- câmera ---------- */
  /**
   * Move a câmera: o ponto (x, y) do mundo vai para (cx, cy) do quadro com zoom z. Ease in-out e blur leve no meio.
   *   K.cam(tl, '#mundo', C.b(4), { x: 540, y: 900, z: 1.6 })      // cx 540, cy 1000, dur 0,9 s
   *   K.cam(tl, '#mundo', C.b(8), K.cheio)                          // volta ao celular inteiro
   * Zoom até 1,85 sai nítido com captura 3x. Uma câmera por vez: nunca duas sobrepostas no mesmo mundo.
   */
  K.cheio = { x: 540, y: 960, z: 1, cx: 540, cy: 960 };
  K.cam = function (tl, sel, t, o) {
    var z = opt(o, 'z', 1), cx = opt(o, 'cx', 540), cy = opt(o, 'cy', 1000), d = opt(o, 'dur', 0.9), b = opt(o, 'blur', 2.2);
    tl.to(sel, { x: cx - o.x * z, y: cy - o.y * z, scale: z, duration: d, ease: opt(o, 'ease', 'power2.inOut'), force3D: false }, t);
    if (b > 0) {
      tl.fromTo(sel, { filter: 'blur(0px)' }, { filter: 'blur(' + b + 'px)', duration: d * 0.45, ease: 'sine.in', immediateRender: false }, t);
      tl.to(sel, { filter: 'blur(0px)', duration: d * 0.45, ease: 'sine.out' }, t + d * 0.5);
      tl.set(sel, { filter: 'none' }, t + d * 0.96);
    }
    return tl;
  };

  /* ---------- navegação DENTRO do celular (elementos .tela) ---------- */
  /** empurra da direita, como no iPhone (avançar). volta = true: a de cima sai para a direita. */
  K.empurra = function (tl, entra, sai, t, o) {
    var d = opt(o, 'dur', 0.5), W = opt(o, 'w', 640);
    if (opt(o, 'volta', false)) {
      tl.set(entra, { opacity: 1 }, t);
      tl.fromTo(entra, { x: -W * 0.3 }, { x: 0, duration: d, ease: 'power3.inOut', immediateRender: false }, t);
      tl.fromTo(sai, { x: 0 }, { x: W, duration: d, ease: 'power3.inOut', immediateRender: false }, t);
    } else {
      tl.set(entra, { opacity: 1 }, t);
      tl.fromTo(entra, { x: W }, { x: 0, duration: d, ease: 'power3.inOut', immediateRender: false }, t);
      tl.fromTo(sai, { x: 0 }, { x: -W * 0.3, duration: d, ease: 'power3.inOut', immediateRender: false }, t);
    }
    tl.set(sai, { opacity: 0 }, t + d);
    return tl;
  };
  /** folha que sobe de baixo (a tela de trás fica) */
  K.folha = function (tl, entra, t, o) {
    tl.set(entra, { opacity: 1 }, t);
    tl.fromTo(entra, { y: opt(o, 'h', 1391) }, { y: 0, duration: opt(o, 'dur', 0.55), ease: 'power3.out', immediateRender: false }, t);
    return tl;
  };
  /** estado novo da MESMA tela (campo preenchido, botão ligado): dissolve curto, sem movimento */
  K.estado = function (tl, entra, sai, t, o) {
    var d = opt(o, 'dur', F(7));
    tl.fromTo(entra, { opacity: 0 }, { opacity: 1, duration: d, ease: 'none', immediateRender: false }, t);
    if (sai) tl.set(sai, { opacity: 0 }, t + d);
    return tl;
  };

  /**
   * Troca de TELA por baixo de um morph: a velha apaga primeiro, a nova acende depois. As duas NUNCA aparecem juntas
   * (dissolver uma interface na outra embaralha o visual). Quem liga as duas é o elemento do K.morph.
   *   K.passa(tl, '#t2', '#t1', C.b(7), { dur: 0.9 })   // mesma duração do morph
   */
  K.passa = function (tl, entra, sai, t, o) {
    var d = opt(o, 'dur', 0.9);
    tl.to(sai, { opacity: 0, duration: d * 0.36, ease: 'sine.in' }, t);
    tl.fromTo(entra, { opacity: 0 }, { opacity: 1, duration: d * 0.42, ease: 'sine.out', immediateRender: false }, t + d * 0.56);
    return tl;
  };

  /* ---------- morph: um elemento vira o próximo ---------- */
  /**
   * .mf com .a (como ele é agora) e .b (o que ele vira). de/para = {x,y,w,h,r} em px do mundo (K.rpt ajuda).
   *   K.morph(tl, '#m1', C.b(6), { de: K.rpt(m.card, 20), para: K.rpt(n.post, 0), dur: 0.8, some: true })
   * Nasce exatamente EM CIMA do original (o original some com K.cutOut no mesmo t, se precisar). some: true = no fim ele
   * desaparece porque a tela de verdade já está por baixo, no mesmo lugar. fotos .a e .b devem ter a proporção de de/para.
   */
  K.morph = function (tl, sel, t, o) {
    var a = o.de, b = o.para, d = opt(o, 'dur', 0.8), e = opt(o, 'ease', 'power3.inOut');
    tl.set(sel, { opacity: 1 }, t);
    tl.fromTo(sel, { x: a.x, y: a.y, width: a.w, height: a.h, borderRadius: a.r || 0 },
      { x: b.x, y: b.y, width: b.w, height: b.h, borderRadius: b.r || 0, duration: d, ease: e, immediateRender: false, force3D: false }, t);
    // conteúdos diferentes: o velho apaga ANTES de o novo acender (a placa do .mf segura o meio). Mesma foto dos dois lados: junto: true
    var j = opt(o, 'junto', false);
    tl.fromTo(sel + ' > .a', { opacity: 1 }, { opacity: 0, duration: d * (j ? 0.4 : 0.3), ease: 'sine.inOut', immediateRender: false }, t + d * (j ? 0.4 : 0.12));
    tl.fromTo(sel + ' > .b', { opacity: 0 }, { opacity: 1, duration: d * 0.4, ease: 'sine.inOut', immediateRender: false }, t + d * (j ? 0.25 : 0.46));
    if (opt(o, 'some', false)) tl.to(sel, { opacity: 0, duration: F(4), ease: 'none' }, t + d);
    return tl;
  };

  /* ---------- toque ---------- */
  /** círculo suave: aparece em cima do alvo, pousa ~0,45 s, aperta em t e some. x,y em px do mundo. */
  K.toque4 = function (tl, sel, t, o) {
    var t0 = Math.max(0, t - opt(o, 'antes', 0.5));
    tl.fromTo(sel, { x: o.x + opt(o, 'dx', 34), y: o.y + opt(o, 'dy', 60), opacity: 0, scale: 1.25 },
      { x: o.x, y: o.y, opacity: 1, scale: 1, duration: F(10), ease: 'power3.out', immediateRender: false }, t0);
    tl.to(sel, { scale: 0.74, duration: F(4), ease: 'power2.out' }, t);
    tl.to(sel, { scale: 1.35, opacity: 0, duration: F(11), ease: 'power2.out' }, t + F(4));
    return tl;
  };

  /* ---------- notebook: foco e realce (px da tela do notebook) ---------- */
  K.foco = function (tl, sel, t, r, ate) {
    tl.set(sel, { x: r.x, y: r.y, width: r.w, height: r.h }, t);
    tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: F(12), ease: 'sine.out', immediateRender: false }, t);
    tl.to(sel, { opacity: 0, duration: F(10), ease: 'sine.in' }, ate - F(10));
    return tl;
  };
  K.realce = function (tl, sel, t, r) {
    tl.set(sel, { x: r.x, y: r.y, width: r.w, height: r.h }, t);
    tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: F(6), ease: 'none', immediateRender: false }, t);
    tl.to(sel, { opacity: 0, duration: F(9), ease: 'sine.in' }, t + 1);
    return tl;
  };

  /* ---------- marca do Club: "velloo" + CLUB, centrada pela tinta ---------- */
  K.LKCLUB = 1.4423;
  K.marcaClub = function (host, w) {
    host = K.arr(host)[0];
    var s = w / 88, lg = document.createElement('div'), cl = document.createElement('span'), f = w * 0.12;
    lg.className = 'logo'; host.appendChild(lg);
    var L = K.logo(lg, { w: w });
    cl.className = 'lk-club'; cl.textContent = 'Club'; cl.style.fontSize = f.toFixed(2) + 'px';
    cl.style.left = (88.6 * s + w * 0.05).toFixed(2) + 'px'; cl.style.top = (22.25 * s - f * 0.86).toFixed(2) + 'px';
    host.appendChild(cl); host.style.width = w + 'px'; host.style.height = 32 * s + 'px';
    host.style.left = (540 - (K.LKCLUB * w) / 2 - 0.026 * s).toFixed(2) + 'px'; host.style.top = (960 - K.LOGO.tinta.cy * s).toFixed(2) + 'px';
    return { L: L, club: cl };
  };
})();
