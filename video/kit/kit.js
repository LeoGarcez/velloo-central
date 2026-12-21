/* ============================================================================
   KIT DE MOTION · Velloo · dez/2026 — grade de batidas + helpers de GSAP.
   Carregado pelo index.html de cada peça (depois do gsap.min.js e do cenas.js).
   Tudo fica em window.K. Como usar, com exemplo de cada helper: kit/LEIA.md.

   Regras que os helpers já respeitam (HyperFrames):
   - uma timeline pausada por cena; tudo com fromTo (estado inicial explícito) ou to;
   - nada de Math.random, Date.now, repeat:-1; nada medido do DOM;
   - quem entra depois do começo da cena nasce com class="oc" (opacity:0 no CSS).
   ========================================================================== */
(function () {
  'use strict';
  var FPS = 30, BPM = (window.PECA && window.PECA.bpm) || 136, QPB = (FPS * 60) / BPM; // 136 BPM: 13,2353 quadros por batida; rodada 4: bpm 120 no cenas.js = 15 quadros
  var K = {};
  K.FPS = FPS;
  K.BPM = BPM;

  /* ---------- tempo ---------- */
  /** quadros → segundos */
  K.F = function (q) { return q / FPS; };
  /** batida (pode ser fracionada: 0.5 = meia batida) → quadro, arredondado na grade */
  K.Q = function (k) { return Math.round(k * QPB); };
  /** batida ABSOLUTA da peça → segundos (no quadro arredondado) */
  K.B = function (k) { return K.Q(k) / FPS; };

  K.EASE = 'expo.out';          // = cubic-bezier(0.16, 1, 0.3, 1)
  K.IN = K.F(14);               // entrada padrão: 14 quadros (12–15)
  K.OUT = K.F(8);               // saída padrão: 8 quadros

  /**
   * Os tempos de UMA cena, tirados da tabela da peça (window.PECA, arquivo cenas.js).
   *   var C = K.cena('b03-relogio');
   *   C.b(2)   → segundos LOCAIS da 2ª batida da cena (cai no mesmo quadro da grade absoluta)
   *   C.dur    → duração da cena em segundos · C.n → batidas · C.ini → batida absoluta em que começa
   *   C.sai    → C.dur − 8 quadros (onde começar a saída para ela terminar no corte)
   */
  K.cena = function (id) {
    var P = window.PECA;
    if (!P || !P.cenas) throw new Error('kit: window.PECA não existe (carregue cenas.js antes do kit.js)');
    var a = 0;
    for (var i = 0; i < P.cenas.length; i++) {
      var c = P.cenas[i];
      if (c.id === id) {
        var q0 = K.Q(a), q1 = K.Q(a + c.batidas);
        return (function (a, q0, q1, n) {
          return {
            id: id, ini: a, n: n, q0: q0, t0: q0 / FPS, dur: (q1 - q0) / FPS, sai: (q1 - q0 - 8) / FPS,
            b: function (k) { return (K.Q(a + k) - q0) / FPS; },
          };
        })(a, q0, q1, c.batidas);
      }
      a += c.batidas;
    }
    throw new Error('kit: a cena "' + id + '" não está em cenas.js');
  };

  /* ---------- util ---------- */
  function arr(alvo) {
    if (typeof alvo === 'string') return Array.prototype.slice.call(document.querySelectorAll(alvo));
    if (alvo && alvo.nodeType) return [alvo];
    return Array.prototype.slice.call(alvo || []);
  }
  K.arr = arr;
  function opt(o, k, d) { return o && o[k] != null ? o[k] : d; }

  /* ---------- entradas ---------- */
  /** Sai do desfoque: blur 40→0 + opacidade + escala 1,1→1. A entrada padrão de card e de objeto. */
  K.blurIn = function (tl, alvo, t, o) {
    tl.fromTo(alvo,
      { opacity: 0, scale: opt(o, 'scale', 1.1), filter: 'blur(' + opt(o, 'blur', 40) + 'px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: opt(o, 'dur', K.IN), ease: opt(o, 'ease', K.EASE), stagger: opt(o, 'passo', 0) }, t);
    return tl;
  };

  /** Sobe de baixo com overshoot leve (back.out). y = de quantos px abaixo ele parte. */
  K.slideUp = function (tl, alvo, t, o) {
    var d = opt(o, 'dur', K.F(15)), passo = opt(o, 'passo', 0);
    tl.fromTo(alvo, { y: opt(o, 'y', 420) }, { y: 0, duration: d, ease: 'back.out(' + opt(o, 'over', 1.15) + ')', stagger: passo }, t);
    tl.fromTo(alvo, { opacity: 0 }, { opacity: 1, duration: K.F(5), ease: 'none', stagger: passo }, t);
    return tl;
  };

  /** Corte seco: aparece no instante t (o elemento tem class="oc"). */
  K.cut = function (tl, alvo, t) { tl.set(alvo, { opacity: 1 }, t); return tl; };
  /** Corte seco para fora. */
  K.cutOut = function (tl, alvo, t) { tl.set(alvo, { opacity: 0 }, t); return tl; };
  /** Troca seca A → B no instante t. */
  K.swap = function (tl, sai, entra, t) { tl.set(sai, { opacity: 0 }, t); tl.set(entra, { opacity: 1 }, t); return tl; };

  /**
   * Push 3D: o objeto vem girado e de longe e assenta de frente. Use em 1 ou 2 momentos do vídeo, não mais.
   * A perspectiva é do próprio elemento (transformPerspective); nunca ponha dois cards num pai com preserve-3d.
   */
  K.push3D = function (tl, alvo, t, o) {
    tl.fromTo(alvo,
      { opacity: 0, transformPerspective: opt(o, 'persp', 1600), rotationY: opt(o, 'ry', -38), rotationX: opt(o, 'rx', 12),
        rotation: opt(o, 'rz', 0), x: opt(o, 'x', 0), y: opt(o, 'y', 0), z: opt(o, 'z', -700), scale: opt(o, 'scale', 0.92), filter: 'blur(' + opt(o, 'blur', 22) + 'px)' },
      { opacity: 1, rotationY: 0, rotationX: 0, rotation: 0, x: 0, y: 0, z: 0, scale: 1, filter: 'blur(0px)',
        duration: opt(o, 'dur', K.F(18)), ease: opt(o, 'ease', K.EASE) }, t);
    return tl;
  };

  /** Pulo de mola (chip, reação, selo): escala 0,6→1 com overshoot + opacidade. */
  K.pop = function (tl, alvo, t, o) {
    var passo = opt(o, 'passo', 0);
    tl.fromTo(alvo, { scale: opt(o, 'scale', 0.6) }, { scale: 1, duration: opt(o, 'dur', K.F(12)), ease: 'back.out(' + opt(o, 'over', 2) + ')', stagger: passo }, t);
    tl.fromTo(alvo, { opacity: 0 }, { opacity: 1, duration: K.F(4), ease: 'none', stagger: passo }, t);
    return tl;
  };

  /** Toque (dedo no botão): afunda 3 quadros e volta com mola. */
  K.press = function (tl, alvo, t, o) {
    var s = opt(o, 'scale', 0.93);
    tl.fromTo(alvo, { scale: 1 }, { scale: s, duration: K.F(3), ease: 'power2.out', immediateRender: false }, t);
    tl.fromTo(alvo, { scale: s }, { scale: 1, duration: K.F(9), ease: 'back.out(2.4)', immediateRender: false }, t + K.F(3));
    return tl;
  };

  /**
   * Toque de tutorial: o dedo (.dedo com um <i> dentro) chega de baixo, pousa, aperta no instante t (o anel abre)
   * e some. x, y = centro do alvo em px, no sistema do pai do dedo (dentro da .desce: as contas do quadro de antes).
   *   <div class="dedo" id="c03-d1"><i></i></div>
   *   K.toque(tl, '#c03-d1', C.b(3), { x: 540, y: 1560 });
   * O dedo fica visível ~0,6 s antes do aperto (chega 12 quadros + pousa 6): dá tempo de ver ONDE é o toque.
   * Opções: dx, dy (de onde vem, padrão 70 e 130), chega, pousa (s), fica (quadros visível depois do aperto, padrão 10).
   */
  K.toque = function (tl, sel, t, o) {
    var x = o.x, y = o.y, ch = opt(o, 'chega', K.F(12)), pousa = opt(o, 'pousa', K.F(6)), fica = K.F(opt(o, 'fica', 10));
    var t0 = Math.max(0, t - pousa - ch);
    tl.fromTo(sel, { x: x + opt(o, 'dx', 70), y: y + opt(o, 'dy', 130), opacity: 0, scale: 1.18 },
      { x: x, y: y, opacity: 1, scale: 1, duration: Math.min(ch, t - t0), ease: K.EASE, immediateRender: false }, t0);
    tl.to(sel, { scale: 0.76, duration: K.F(3), ease: 'power2.out' }, t);
    tl.to(sel, { scale: 1, duration: K.F(7), ease: 'back.out(2.2)' }, t + K.F(3));
    tl.fromTo(sel + ' i', { scale: 0.7, opacity: 0.95 }, { scale: 2.2, opacity: 0, duration: K.F(14), ease: 'power2.out', immediateRender: false }, t);
    tl.to(sel, { opacity: 0, duration: K.F(6), ease: 'power1.in' }, t + fica);
    return tl;
  };

  /* ---------- texto ---------- */
  /**
   * Fatia o texto em palavras (<span class="w">), sem animar. Se o elemento tiver filhos .ln, cada linha é fatiada
   * separada (a quebra de linha é sua). Um filho que já é elemento (pílula .pil, número .az) entra INTEIRO como uma
   * "palavra", com a classe dele preservada. Devolve a lista das palavras, na ordem de leitura.
   */
  K.split = function (el) {
    el = arr(el)[0];
    if (!el) throw new Error('kit: K.split sem elemento');
    if (el.__w) return el.__w;
    var linhas = arr(el.querySelectorAll('.ln'));
    if (!linhas.length) linhas = [el];
    var ws = [];
    linhas.forEach(function (ln) {
      var nos = Array.prototype.slice.call(ln.childNodes), espaco = false, primeiro = true;
      while (ln.firstChild) ln.removeChild(ln.firstChild);
      function poe(no) {
        if (espaco && !primeiro) ln.appendChild(document.createTextNode(' '));
        ln.appendChild(no);
        ws.push(no);
        espaco = false;
        primeiro = false;
      }
      nos.forEach(function (no) {
        if (no.nodeType === 3) {
          var txt = no.nodeValue;
          if (/^\s/.test(txt)) espaco = true;
          txt.split(/\s+/).filter(Boolean).forEach(function (p, i) {
            if (i > 0) espaco = true;
            var sp = document.createElement('span');
            sp.className = 'w';
            sp.textContent = p;
            poe(sp);
          });
          if (/\s$/.test(txt)) espaco = true;
        } else if (no.nodeType === 1) {
          no.classList.add('w');
          poe(no);
        }
      });
    });
    el.__w = ws;
    return ws;
  };

  /**
   * Texto entrando palavra por palavra (blur + subida) e, se você der `sai`, saindo.
   *   K.words(tl, '#cap', C.b(0), { passo: K.F(3), sai: C.b(3) - K.OUT })
   * passo  = intervalo entre palavras (s). Padrão 3 quadros.
   * tempos = [t0, t1, …] um instante por palavra (para cada palavra cair numa batida); ganha do passo.
   * O texto precisa ficar ≥ 1,2 s na tela (3 batidas).
   */
  K.words = function (tl, el, t, o) {
    var ws = K.split(el), d = opt(o, 'dur', K.F(12)), passo = opt(o, 'passo', K.F(3)), tempos = opt(o, 'tempos', null);
    var de = { opacity: 0, y: opt(o, 'y', 54), filter: 'blur(' + opt(o, 'blur', 18) + 'px)' };
    if (opt(o, 'scale', null) != null) de.scale = o.scale;
    ws.forEach(function (w, i) {
      var para = { opacity: 1, y: 0, filter: 'blur(0px)', duration: d, ease: opt(o, 'ease', K.EASE) };
      if (de.scale != null) para.scale = 1;
      tl.fromTo(w, Object.assign({}, de), para, tempos ? tempos[i] : t + i * passo);
    });
    if (opt(o, 'sai', null) != null) K.wordsOut(tl, el, o.sai, o);
    return ws;
  };
  /** Saída do texto palavra por palavra (sobe e desfoca), ~8 quadros no total. */
  K.wordsOut = function (tl, el, t, o) {
    var ws = K.split(el), n = ws.length, passoSai = opt(o, 'passoSai', K.F(1));
    var d = Math.max(K.F(4), K.OUT - (n - 1) * passoSai);
    ws.forEach(function (w, i) {
      tl.to(w, { opacity: 0, y: -opt(o, 'ySai', 36), filter: 'blur(14px)', duration: d, ease: 'power2.in' }, t + i * passoSai);
    });
    return tl;
  };

  /* ---------- enquanto a cena dura ---------- */
  /**
   * Scroll dentro do card: anda a camada .rola de `de` até `ate` (px; negativo = conteúdo sobe).
   * Fundo e cabeçalho ficam em .fundo/.topo, parados.
   */
  K.scrollIn = function (tl, alvo, t, o) {
    tl.fromTo(alvo, { y: opt(o, 'de', 0) }, { y: opt(o, 'ate', -600), duration: opt(o, 'dur', K.F(40)), ease: opt(o, 'ease', 'power3.inOut') }, t);
    return tl;
  };

  /**
   * Deriva leve de t0 a t1 (nada fica parado mais de ~1 s). Não briga com blurIn/slideUp no mesmo elemento:
   * usa as propriedades CSS `scale`/`translate` (classe .k-drift), não o transform do GSAP.
   *   K.drift(tl, '#card', C.b(0), C.dur)                    // escala 1 → 1,02
   *   K.drift(tl, '#card', C.b(0), C.dur, { y: -10, scale: 1 }) // sobe 10 px
   */
  K.drift = function (tl, alvo, t0, t1, o) {
    arr(alvo).forEach(function (el) { el.classList.add('k-drift'); });
    tl.fromTo(alvo,
      { '--k-ds': opt(o, 'de', 1), '--k-dx': '0px', '--k-dy': '0px' },
      { '--k-ds': opt(o, 'scale', 1.02), '--k-dx': opt(o, 'x', 0) + 'px', '--k-dy': opt(o, 'y', 0) + 'px', duration: Math.max(0.01, t1 - t0), ease: opt(o, 'ease', 'none') }, t0);
    return tl;
  };

  /**
   * Batida: um pulso curto de escala no instante t (corte seco com peso, troca de tela no ritmo).
   * Também não briga com as entradas (usa a mesma classe .k-drift).  K.bump(tl, '#card', C.b(1))
   */
  K.bump = function (tl, alvo, t, o) {
    arr(alvo).forEach(function (el) { el.classList.add('k-drift'); });
    tl.fromTo(alvo, { '--k-bs': opt(o, 'scale', 1.028) }, { '--k-bs': 1, duration: opt(o, 'dur', K.F(9)), ease: K.EASE, immediateRender: false }, t);
    return tl;
  };

  /**
   * Número contando (tabular). fmt recebe o valor corrente e devolve o texto.
   *   K.count(tl, '#kcal', C.b(4), { de: 0, ate: 512, dur: K.F(30) })
   *   K.count(tl, '#nota', t, { de: 0, ate: 4.27, dur: 1, fmt: function (v) { return v.toFixed(2).replace('.', ','); } })
   */
  K.count = function (tl, alvo, t, o) {
    var els = arr(alvo), st = { v: opt(o, 'de', 0) };
    var fmt = opt(o, 'fmt', function (v) { return String(Math.round(v)); });
    var pinta = function () { var s = fmt(st.v); els.forEach(function (el) { if (el.textContent !== s) el.textContent = s; }); };
    els.forEach(function (el) { el.classList.add('num'); });
    pinta();
    tl.fromTo(st, { v: opt(o, 'de', 0) }, { v: o.ate, duration: opt(o, 'dur', K.F(30)), ease: opt(o, 'ease', 'power2.out'), onUpdate: pinta }, t);
    return tl;
  };

  /**
   * Leque: N elementos empilhados no mesmo ponto abrem em leque (o do meio fica reto).
   *   K.fan(tl, '.stk', C.b(0), { dx: 250, ang: 11 })
   * dx = distância entre vizinhos (px) · ang = giro por posição (graus) · dy = quanto as pontas descem.
   */
  K.fan = function (tl, alvo, t, o) {
    var els = arr(alvo), mid = (els.length - 1) / 2;
    var dx = opt(o, 'dx', 250), ang = opt(o, 'ang', 11), dy = opt(o, 'dy', 46), passo = opt(o, 'passo', K.F(2));
    els.forEach(function (el, i) {
      var k = i - mid;
      tl.fromTo(el,
        { opacity: 0, x: 0, y: opt(o, 'y', 300), rotation: 0, scale: opt(o, 'scale', 0.72), filter: 'blur(18px)' },
        { opacity: 1, x: k * dx, y: Math.abs(k) * dy, rotation: k * ang, scale: 1, filter: 'blur(0px)',
          duration: opt(o, 'dur', K.F(16)), ease: 'back.out(1.3)' }, t + i * passo);
    });
    return tl;
  };

  /* ---------- saídas (~8 quadros) ---------- */
  /** Some no desfoque (cresce um pouco). Comece em C.sai para terminar no corte. */
  K.outBlur = function (tl, alvo, t, o) {
    tl.to(alvo, { opacity: 0, scale: opt(o, 'scale', 1.06), filter: 'blur(' + opt(o, 'blur', 26) + 'px)', duration: opt(o, 'dur', K.OUT), ease: 'power2.in', stagger: opt(o, 'passo', 0) }, t);
    return tl;
  };
  /** Sai por cima. */
  K.outUp = function (tl, alvo, t, o) {
    tl.to(alvo, { opacity: 0, y: -opt(o, 'y', 260), duration: opt(o, 'dur', K.OUT), ease: 'power3.in', stagger: opt(o, 'passo', 0) }, t);
    return tl;
  };

  /* ---------- logo e assinatura ---------- */
  /* peças do logo (refs/logo-velloo.svg, caixa 88×32): d = caminhos, c = centro da peça */
  K.LOGO = {"v": {"c": [7.626, 14.383], "d": ["M15.2256 8.09247C15.1531 7.64135 14.9593 7.27731 14.6422 7.00013C14.3234 6.72285 13.8977 6.58338 13.3651 6.58338C12.7491 6.58338 12.2672 6.71198 11.9176 6.96928C11.5698 7.22471 11.2509 7.70307 10.9646 8.39864L7.70736 16.4367L4.53346 8.46025C4.26715 7.70307 3.96472 7.19934 3.62583 6.95291C3.28891 6.7066 2.83054 6.58338 2.25807 6.58338C1.58061 6.58338 1.05701 6.72285 0.68748 7.00013C0.319706 7.27731 0.0987562 7.64508 0.0261678 8.10697C-0.0462009 8.56897 0.0316593 9.06709 0.25821 9.59981L4.87224 20.3063C5.18027 20.9422 5.55518 21.4149 5.99544 21.7231C6.43569 22.0291 6.96467 22.1831 7.58063 22.1831C8.19472 22.1831 8.7292 22.0291 9.18021 21.7231C9.63134 21.4149 9.99 20.953 10.2563 20.3372L14.9955 9.56895C15.2202 9.03634 15.2981 8.5436 15.2256 8.09247Z"]}, "e": {"c": [23.933, 14.383], "d": ["M20.876 12.9838C20.943 12.4784 21.0662 12.0218 21.2419 11.6143C21.5282 10.9495 21.9376 10.4404 22.472 10.0925C23.0047 9.74281 23.6514 9.56898 24.4104 9.56898C25.088 9.56898 25.6567 9.71745 26.1187 10.0146C26.5789 10.3117 26.934 10.7428 27.1804 11.3063C27.3815 11.7719 27.5011 12.3316 27.5353 12.9838H20.876ZM31.0246 15.0907C31.2709 14.8969 31.3942 14.6052 31.3942 14.214C31.3942 13.0454 31.2311 11.9838 30.9032 11.031C30.5735 10.0762 30.0916 9.26643 29.4557 8.59974C28.82 7.93305 28.0663 7.42032 27.1948 7.06166C26.3235 6.703 25.3234 6.5218 24.1948 6.5218C22.7184 6.5218 21.396 6.86058 20.2256 7.53815C19.0571 8.21571 18.1387 9.13235 17.472 10.2917C16.8052 11.4512 16.4719 12.81 16.4719 14.3678C16.4719 15.9893 16.8162 17.3896 17.5028 18.5689C18.1894 19.7484 19.1749 20.6559 20.4575 21.2918C21.7384 21.9277 23.2727 22.2447 25.0571 22.2447C25.8561 22.2447 26.6967 22.1577 27.5789 21.9839C28.4612 21.8099 29.262 21.5164 29.9793 21.107C30.3888 20.8806 30.6822 20.5998 30.8562 20.261C31.03 19.9222 31.108 19.578 31.0861 19.2303C31.0662 18.8806 30.9485 18.5781 30.7328 18.3226C30.5173 18.0653 30.2347 17.897 29.8869 17.8153C29.5373 17.732 29.117 17.8045 28.626 18.0292C28.0518 18.2973 27.4503 18.4911 26.8253 18.6143C26.2003 18.7375 25.6405 18.7991 25.1496 18.7991C23.6931 18.7991 22.6061 18.4295 21.8868 17.6922C21.3579 17.1468 21.0227 16.3787 20.8851 15.3843H29.9484C30.4195 15.3843 30.7801 15.2863 31.0246 15.0907Z"]}, "l1": {"c": [38.317, 11.122], "d": ["M42.3326 18.723C42.1986 18.4874 41.9686 18.3787 41.6406 18.3987C41.4956 18.4204 41.3471 18.4404 41.1949 18.4603C41.041 18.482 40.8815 18.4911 40.7166 18.4911C40.1225 18.4911 39.6442 18.2918 39.2873 17.8914C38.9268 17.4912 38.7475 16.8716 38.7475 16.0308V2.33875C38.7475 1.55983 38.5482 0.974728 38.1478 0.585211C37.7475 0.195693 37.1678 0 36.4105 0C35.6913 0 35.1279 0.195693 34.7167 0.585211C34.3072 0.974728 34.1026 1.55983 34.1026 2.33875V16.214C34.1026 18.2248 34.5536 19.7321 35.4558 20.7375C36.3579 21.7429 37.7221 22.2447 39.5481 22.2447C39.8146 22.2447 40.0809 22.2339 40.3472 22.2139C40.6135 22.1939 40.8399 22.1723 41.0247 22.1523C41.5373 22.0708 41.9179 21.8661 42.1623 21.5382C42.4087 21.2103 42.5318 20.7483 42.5318 20.1523C42.5318 19.4349 42.4649 18.9585 42.3326 18.723Z"]}, "l2": {"c": [48.563, 11.122], "d": ["M52.5773 18.723C52.445 18.4874 52.2132 18.3787 51.8852 18.3987C51.7421 18.4204 51.5935 18.4404 51.4396 18.4603C51.2856 18.482 51.1262 18.4911 50.9631 18.4911C50.3671 18.4911 49.8907 18.2918 49.532 17.8914C49.1733 17.4912 48.9939 16.8716 48.9939 16.0308V2.33875C48.9939 1.55983 48.7928 0.974728 48.3943 0.585211C47.9939 0.195693 47.4142 0 46.6551 0C45.9377 0 45.3726 0.195693 44.9631 0.585211C44.5518 0.974728 44.3472 1.55983 44.3472 2.33875V16.214C44.3472 18.2248 44.7982 19.7321 45.7022 20.7375C46.6044 21.7429 47.9685 22.2447 49.7928 22.2447C50.0592 22.2447 50.3272 22.2339 50.5937 22.2139C50.8599 22.1939 51.0864 22.1723 51.271 22.1523C51.782 22.0708 52.1625 21.8661 52.4088 21.5382C52.6552 21.2103 52.7783 20.7483 52.7783 20.1523C52.7783 19.4349 52.7113 18.9585 52.5773 18.723Z"]}, "o": {"c": [61.716, 14.383], "d": ["M64.6226 16.8607C64.3363 17.5182 63.9469 18.0037 63.4542 18.3226C62.9614 18.6397 62.3781 18.7991 61.7005 18.7991C60.7168 18.7991 59.9161 18.4404 59.3001 17.723C58.686 17.0037 58.378 15.886 58.378 14.3679C58.378 13.3841 58.5156 12.5636 58.7928 11.9077C59.07 11.2502 59.4595 10.7683 59.9614 10.4602C60.465 10.1541 61.0447 10.0001 61.7005 10.0001C62.706 10.0001 63.5158 10.3533 64.1317 11.0617C64.7457 11.7683 65.0538 12.8715 65.0538 14.3679C65.0538 15.3733 64.9107 16.2048 64.6226 16.8607ZM68.7314 10.1994C68.0647 9.02001 67.1317 8.11249 65.9305 7.47655C64.7313 6.84071 63.3201 6.52181 61.7005 6.52181C60.5102 6.52181 59.4178 6.70289 58.4233 7.06166C57.4287 7.42032 56.5774 7.94392 55.8707 8.6306C55.1624 9.31706 54.6243 10.1432 54.2548 11.107C53.8853 12.0708 53.7004 13.1577 53.7004 14.3679C53.7004 15.9893 54.0337 17.3896 54.7004 18.569C55.3671 19.7484 56.2946 20.6559 57.4849 21.2918C58.6751 21.9277 60.0791 22.2447 61.7005 22.2447C62.9306 22.2447 64.0393 22.0654 65.023 21.7067C66.0085 21.3481 66.849 20.83 67.5466 20.1524C68.244 19.4767 68.7821 18.6451 69.1624 17.6613C69.5412 16.6758 69.7314 15.5798 69.7314 14.3679C69.7314 12.7683 69.398 11.3786 68.7314 10.1994Z"]}, "bola": {"c": [79.837, 14.392], "d": ["M82.849 18.6213C81.9059 16.8158 81.6147 14.7095 82.0291 12.6906C82.4011 10.8795 83.3703 9.19828 84.77 7.92342C84.542 7.76628 84.3053 7.61835 84.0539 7.48504C83.5322 7.20973 82.9742 6.99416 82.3764 6.83833C81.5919 6.63363 80.7404 6.53041 79.8219 6.53041C79.1897 6.53041 78.5846 6.58103 78.0085 6.68437C77.4994 6.7731 77.0123 6.90169 76.5466 7.07026C75.94 7.28858 75.3878 7.56894 74.8887 7.90915C76.2969 9.18576 77.2723 10.8724 77.6456 12.6905C78.0603 14.7095 77.7691 16.8158 76.8258 18.6214C76.3669 19.5 75.77 20.2884 75.0534 20.9684C75.2318 21.0853 75.4145 21.1977 75.6064 21.3004C76.7967 21.9362 78.2024 22.2533 79.8219 22.2533C81.054 22.2533 82.1608 22.0739 83.1444 21.7152C83.6847 21.5185 84.1799 21.2722 84.6333 20.9798C83.9115 20.2975 83.3107 19.5051 82.849 18.6213Z", "M73.338 19.3644L73.3817 19.3238C73.9365 18.8101 74.3962 18.2084 74.7476 17.5357C75.4417 16.2072 75.6551 14.6539 75.3489 13.1622C75.0663 11.7859 74.3071 10.5079 73.2094 9.55346C72.8732 10.0263 72.5946 10.5463 72.3762 11.1156C72.0067 12.0792 71.822 13.1663 71.822 14.3764C71.822 15.7279 72.0538 16.9253 72.5177 17.9706C72.61 18.179 72.7114 18.3818 72.822 18.5775C72.979 18.8553 73.1519 19.1168 73.338 19.3644Z", "M86.8528 10.2079C86.727 9.9853 86.5886 9.77556 86.4439 9.5724C85.3578 10.5248 84.6066 11.7949 84.326 13.1622C84.0197 14.6538 84.2332 16.2071 84.9272 17.5357C85.2786 18.2084 85.7382 18.81 86.2931 19.3238L86.352 19.3785C86.728 18.8724 87.0392 18.3032 87.284 17.6699C87.5521 16.9725 87.726 16.2188 87.8039 15.4071C87.8366 15.0738 87.8528 14.7297 87.8528 14.3764C87.8528 12.7767 87.5195 11.3873 86.8528 10.2079Z"]}, "arco": {"c": [45.506, 27.401], "d": ["M70.5307 22.7959C60.2638 31.74 35.0759 31.0244 23.3335 25.5716C21.1229 24.6125 19.0405 23.3389 17.0286 21.9587C18.9611 23.4975 20.9674 24.9304 23.1301 26.0636C33.8223 31.5972 46.8838 32.8439 58.6164 31.5079C63.6055 30.7991 68.5988 29.446 72.8704 26.2103C73.7613 25.5333 73.9827 24.1947 73.3633 23.2263C72.7221 22.214 71.4066 22.0151 70.5307 22.7959Z"]}};
  K.LOGO.tinta = { cx: 43.9033, cy: 16.0 }; // centro da tinta (bbox) na caixa 88×32; conferido no quadro renderizado

  /**
   * Monta o logo "velloo" em peças animáveis dentro de `host` (uma <div class="logo"> já posicionada).
   * w = largura em px (altura = w × 32/88). Devolve { letras:[v,e,l,l,o], bola, arco }.
   * O logo ocupa a caixa inteira 88×32 do desenho; para centrar no quadro use K.logoCentro().
   */
  K.logo = function (host, o) {
    host = arr(host)[0];
    var w = opt(o, 'w', 620), h = (w * 32) / 88;
    host.style.width = w + 'px';
    host.style.height = h + 'px';
    var out = { letras: [], bola: null, arco: null, w: w, h: h };
    ['v', 'e', 'l1', 'l2', 'o', 'bola', 'arco'].forEach(function (nome) {
      var p = K.LOGO[nome], d = document.createElement('div');
      d.className = 'pc ' + nome;
      d.style.transformOrigin = ((p.c[0] / 88) * 100).toFixed(3) + '% ' + ((p.c[1] / 32) * 100).toFixed(3) + '%';
      d.innerHTML = '<svg viewBox="0 0 88 32" fill="currentColor" aria-hidden="true">' + p.d.map(function (x) { return '<path d="' + x + '"/>'; }).join('') + '</svg>';
      host.appendChild(d);
      if (nome === 'bola') out.bola = d; else if (nome === 'arco') out.arco = d; else out.letras.push(d);
    });
    return out;
  };
  /**
   * left/top (px) para o DESENHO do logo (a tinta, não a caixa) ficar no centro exato do quadro 1080×1920.
   * A tinta vai de x 0,026 a 87,853 e de y 0 a 31,93 na caixa 88×32 (medido no quadro renderizado).
   */
  K.logoCentro = function (w, cx, cy) {
    var s = w / 88;
    return { left: (cx == null ? 540 : cx) - K.LOGO.tinta.cx * s, top: (cy == null ? 960 : cy) - K.LOGO.tinta.cy * s };
  };

  /**
   * A assinatura: as letras saem do desfoque, a bola chega rolando, o traço azul corre até a bola (que reage)
   * e a linha de apoio entra palavra por palavra. Sempre no centro do quadro (K.logoCentro).
   *   var L = K.logo('#logo', { w: 640 });
   *   K.assinatura(tl, L, C.b(0), { tArco: C.b(1), tChega: C.b(2), linha: '#linha', tLinha: C.b(3) });
   * tArco = quando o traço começa · tChega = quando encosta na bola (ponha numa batida) · linha/tLinha = texto de apoio.
   */
  K.assinatura = function (tl, L, t, o) {
    var passo = K.F(2);
    L.letras.forEach(function (el, i) {
      tl.fromTo(el, { opacity: 0, y: 34, scale: 1.12, filter: 'blur(22px)' },
        { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: K.F(13), ease: K.EASE }, t + i * passo);
    });
    // a bola chega rolando da direita e para no lugar
    tl.fromTo(L.bola, { opacity: 0, x: L.w * 0.2, rotation: 220, filter: 'blur(14px)' },
      { opacity: 1, x: 0, rotation: 0, filter: 'blur(0px)', duration: K.F(14), ease: K.EASE }, t + K.F(6));
    // o traço corre da esquerda até a bola (recorte na <div> que embrulha o svg, nunca no svg)
    var tA = opt(o, 'tArco', t + K.F(9)), tC = opt(o, 'tChega', tA + K.F(13));
    tl.fromTo(L.arco, { clipPath: 'inset(0% 82% 0% 0%)' }, { clipPath: 'inset(0% 14% 0% 0%)', duration: tC - tA, ease: 'power3.inOut' }, tA);
    // a bola sente a chegada do traço
    tl.fromTo(L.bola, { scale: 1 }, { scale: 1.12, duration: K.F(3), ease: 'power2.out', immediateRender: false }, tC - K.F(2));
    tl.fromTo(L.bola, { scale: 1.12 }, { scale: 1, duration: K.F(12), ease: 'back.out(2.4)', immediateRender: false }, tC + K.F(1));
    if (opt(o, 'linha', null)) {
      K.words(tl, o.linha, opt(o, 'tLinha', tC), { passo: opt(o, 'passoLinha', K.F(2)), y: 26, blur: 12, dur: K.F(12) });
    }
    return tl;
  };

  window.K = K;
})();
