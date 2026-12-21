/* ============================================================================
   RODADA 5/6 · linguagem de cinema. Carregar DEPOIS de kit.js e r4.js. Regras: BRIEF.md "RODADA 6".
   Saiu do piloto (videos/e2-stickers/movimento.js): mesmas curvas, mesmos tempos. Tempos sempre em SEGUNDOS.
     var C = K.cena('corpo'), tl = gsap.timeline({ paused: true }), R = K.r5(tl, C);
   ========================================================================== */
(function () {
  'use strict';
  var K = window.K, F = K.F;
  function opt(o, k, d) { return o && o[k] != null ? o[k] : d; }

  K.r5 = function (tl, C) {
    var $ = function (i) { return document.getElementById(i); }, R = { tl: tl, C: C, $: $ };

    /* ---------- título ---------- */
    /**
     * As palavras sobem de trás de uma linha e saem por cima. `ate` = instante em que já saiu.
     * QUEBRA de propósito se faltar tempo de leitura (1 s a cada 3 palavras + 0,5 s). Nunca dois títulos juntos:
     * o próximo começa depois do `ate` do anterior. { fica: true } = não sai (último título antes do fecho).
     */
    R.titulo = function (id, t, ate, o) {
      var ws = document.querySelectorAll('#' + id + ' i'), n = ws.length, cheio = ate - t - 0.55;
      if (!n) throw new Error('r5: título #' + id + ' sem palavras (<span class="m"><i>…</i></span>)');
      if (n > 4) throw new Error('r5: título #' + id + ' tem ' + n + ' palavras; o máximo é 4');
      if (cheio + 0.001 < n / 3 + 0.5) throw new Error('r5: título #' + id + ' fica ' + cheio.toFixed(2) + ' s; precisa de ' + (n / 3 + 0.5).toFixed(2) + ' s');
      tl.fromTo(ws, { y: 132, rotation: 4 }, { y: 0, rotation: 0, duration: 0.75, ease: 'expo.out', stagger: 0.07, immediateRender: false }, t);
      if (!opt(o, 'fica', false)) tl.to(ws, { y: -132, duration: 0.32, ease: 'power3.in', stagger: 0.03 }, ate - 0.38);
      return tl;
    };

    /* ---------- câmera (um só mundo: #mundo, transform-origin 0 0) ---------- */
    /** vista = { x, y, z, cy, cx? }: o ponto (x, y) do mundo vai para (cx = 540, cy) do quadro com zoom z */
    R.alvo = function (v) { return { x: (v.cx == null ? 540 : v.cx) - v.x * v.z, y: v.cy - v.y * v.z, scale: v.z }; };
    /** põe a câmera numa vista, sem animar (estado do quadro 0) */
    R.poe = function (v) { gsap.set('#mundo', R.alvo(v)); };
    /** leva a câmera até a vista em d segundos. A câmera não para: encadeie um cam no fim do outro, com eases suaves */
    R.cam = function (t, v, d, e) { tl.to('#mundo', Object.assign(R.alvo(v), { duration: d, ease: e || 'power3.inOut', force3D: false }), t); return tl; };
    /** onde um ponto do mundo aparece no QUADRO quando a câmera está na vista v (para ligar mundo ↔ camadas de fora) */
    R.q = function (p, v) { return { x: (v.cx == null ? 540 : v.cx) + (p.x - v.x) * v.z, y: v.cy + (p.y - v.y) * v.z }; };
    /** toque (círculo suave do r4) num ponto do mundo */
    R.toque = function (sel, t, p, o) { K.toque4(tl, sel, t, Object.assign({ x: p.x, y: p.y }, o || {})); return tl; };

    /* ---------- órbita lenta em volta do aparelho ---------- */
    /**
     * Um só escritor no #orb. Devolve { peso }: tl.to(O.peso, { v: 0 … 1 }) liga e desliga (0 = de frente, parado).
     * Desligue (v: 0) antes de um morph que precise casar posição com camada de fora do mundo.
     */
    R.orbita = function (o) {
      var orb = { t: 0 }, pv = opt(o, 'peso', 1), peso = {}, ay = opt(o, 'y', 5.2), ax = opt(o, 'x', 2.1), el = $(opt(o, 'id', 'orb'));
      if (!el) throw new Error('r5: falta <div id="orb"> dentro do #mundo');
      /* Com peso 0 o #orb fica SEM transform: perspective() parado faz o Chrome desenhar a tela em 1× e o zoom acima de ~1,5 sai mole.
         O peso repinta na hora em que muda (antes só repintava no quadro seguinte, o que errava em seek). */
      function pinta() {
        var t = orb.t;
        if (Math.abs(pv) < 0.0005) { el.style.transform = 'none'; return; }
        el.style.transform = 'perspective(2400px) rotateY(' + (pv * ay * Math.sin(t * 0.62 + 0.5)).toFixed(4) + 'deg) rotateX(' + (pv * ax * Math.sin(t * 0.47 + 1.2)).toFixed(4) + 'deg)';
      }
      Object.defineProperty(peso, 'v', { get: function () { return pv; }, set: function (x) { pv = +x; pinta(); }, enumerable: true });
      pinta(); tl.fromTo(orb, { t: 0 }, { t: C.dur, duration: C.dur, ease: 'none', onUpdate: pinta }, 0);
      return { peso: peso, pinta: pinta };
    };

    /** o aparelho entra de baixo, girando para ficar de frente, saindo do desfoque (como no piloto) */
    R.entra = function (t, o) {
      var ent = opt(o, 'ent', '#ent'), fone = opt(o, 'fone', '#fone');
      tl.set(fone, { opacity: 1 }, t);
      tl.fromTo(ent, { y: opt(o, 'y', 1250), rotationX: opt(o, 'rx', 34), transformPerspective: 2400 }, { y: 0, rotationX: 0, duration: opt(o, 'dur', 1.3), ease: 'power3.out', immediateRender: false }, t);
      tl.fromTo(fone, { filter: 'blur(16px)' }, { filter: 'blur(0px)', duration: 0.6, ease: 'power2.out', immediateRender: false }, t); tl.set(fone, { filter: 'none' }, t + 0.62);
      return tl;
    };
    /** reflexo que passa pelo vidro: <div class="refl" id="refl"><i></i></div> dentro do .fone */
    R.reflexo = function (t, o) { tl.fromTo(opt(o, 'sel', '#refl') + ' i', { x: 0 }, { x: 1900, duration: opt(o, 'dur', 1.6), ease: 'sine.inOut', immediateRender: false }, t); return tl; };

    /* ---------- fecho ---------- */
    function palco() { var m = $('mundo') || document.querySelector('.tt') || document.querySelector('.palco > *'); if (!m) throw new Error('r5: não achei o .palco da cena'); return m.closest('.palco') || m.parentNode; }
    function garante(id, cls, pai) { var e = $(id); if (!e) { e = document.createElement('div'); e.id = id; if (cls) e.className = cls; (pai || palco()).appendChild(e); } return e; }
    /**
     * Fecho do App: fundo preto, logo no centro exato, "@vellooapp" embaixo; o logo fica ≥ 1 s parado antes do fim.
     * Precisa de ~3 s (tL ≤ C.dur − 3). A última cena ENTREGA um objeto ao logo:
     *   bolaDe: { x, y, d }  um círculo do QUADRO (avatar, marcador, anel) que vira a bola do logo
     *   logoDe: { x, y, w }  um logo "velloo" que já está no quadro (canto esquerdo-topo e largura) cresce até o centro
     * Sem nenhum dos dois, as letras saem do desfoque. linha: texto de baixo (padrão '@vellooapp').
     */
    R.fechoApp = function (tL, o) {
      var W = opt(o, 'w', 620), p = K.logoCentro(W), s = W / 88, bg = garante('fimbg'), host = garante('fim', 'logo oc'), ln = garante('fim-l');
      if (C.dur - tL < 2.9) throw new Error('r5: o fecho precisa de 3 s; sobraram ' + (C.dur - tL).toFixed(2));
      if (!ln.firstChild) ln.innerHTML = '<i>' + opt(o, 'linha', '@vellooapp') + '</i>';
      host.style.left = '0px'; host.style.top = '0px';
      var L = K.logo(host, { w: W }), de = opt(o, 'logoDe', null), bola = opt(o, 'bolaDe', null);
      tl.to(bg, { opacity: 1, duration: opt(o, 'fundoDur', 0.6), ease: 'power1.inOut' }, tL + opt(o, 'fundoEm', 0));
      if (de) {
        var k = de.w / W;
        tl.set(host, { opacity: 1 }, tL);
        tl.fromTo(host, { x: de.x, y: de.y, scale: k }, { x: p.left, y: p.top, scale: 1, duration: 1.05, ease: 'power3.inOut', immediateRender: false, force3D: false }, tL);
      } else {
        gsap.set(host, { x: p.left, y: p.top });
        gsap.set(L.letras, { opacity: 0 });   /* senão as letras aparecem prontas entre tL e a entrada delas (com bolaDe: 0,45 s) */
        tl.set(host, { opacity: 1 }, tL);
        L.letras.forEach(function (el, i) { tl.fromTo(el, { opacity: 0, y: 34, scale: 1.12, filter: 'blur(22px)' }, { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: F(13), ease: 'expo.out', immediateRender: false }, tL + (bola ? 0.45 : 0.1) + i * F(2)); });
        if (bola) {
          var c = K.LOGO.bola.c, d0 = 16.03 * s, bx = bola.x - (p.left + c[0] * s), by = bola.y - (p.top + c[1] * s);
          tl.fromTo(L.bola, { x: bx, y: by, scale: bola.d / d0, rotation: -200, opacity: 1 }, { x: 0, y: 0, scale: 1, rotation: 0, duration: 1.0, ease: 'power3.inOut', immediateRender: false, force3D: false }, tL);
        } else {
          gsap.set(L.bola, { opacity: 0 });
          tl.fromTo(L.bola, { opacity: 0, x: W * 0.2, rotation: 220, filter: 'blur(14px)' }, { opacity: 1, x: 0, rotation: 0, filter: 'blur(0px)', duration: F(14), ease: 'expo.out', immediateRender: false }, tL + 0.3);
        }
      }
      gsap.set(L.arco, { clipPath: 'inset(0% 82% 0% 0%)' });
      tl.fromTo(L.arco, { clipPath: 'inset(0% 82% 0% 0%)' }, { clipPath: 'inset(0% 14% 0% 0%)', duration: 0.6, ease: 'power3.inOut', immediateRender: false }, tL + 0.8);
      tl.to(L.bola, { scale: 1.12, rotation: 14, duration: F(4), ease: 'power2.out' }, tL + 1.3); tl.to(L.bola, { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, tL + 1.3 + F(4));
      tl.to('#fim-l i', { y: 0, duration: 0.7, ease: 'expo.out' }, tL + 1.1);
      return { L: L, centro: p, w: W };
    };
    /**
     * Fecho do Club: cortina no azul #0D5C6D, marca "velloo CLUB" no centro, "link na bio" embaixo. ~3 s.
     * de: 'baixo' (padrão) | 'cima' | 'fade' = por onde o azul entra.
     */
    R.fechoClub = function (tL, o) {
      var bg = garante('fimbg'), host = garante('fim-mk', 'lk oc'), ln = garante('fim-l'), de = opt(o, 'de', 'baixo');
      if (C.dur - tL < 2.9) throw new Error('r5: o fecho precisa de 3 s; sobraram ' + (C.dur - tL).toFixed(2));
      if (!ln.firstChild) ln.innerHTML = '<i>' + opt(o, 'linha', 'link na bio') + '</i>';
      bg.style.background = '#0D5C6D';
      if (de === 'fade') tl.to(bg, { opacity: 1, duration: 0.6, ease: 'power1.inOut' }, tL);
      else { tl.set(bg, { opacity: 1 }, tL); tl.fromTo(bg, { yPercent: de === 'cima' ? -100 : 100 }, { yPercent: 0, duration: 0.8, ease: 'power3.inOut', immediateRender: false }, tL); }
      var M = K.marcaClub(host, opt(o, 'w', 520)), L = M.L;
      tl.set(host, { opacity: 1 }, tL + 0.45);
      tl.fromTo(M.club, { opacity: 0, x: -22, filter: 'blur(10px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: F(12), ease: 'expo.out', immediateRender: false }, tL + 1.15);
      K.assinatura(tl, L, tL + 0.45, { tArco: tL + 0.75, tChega: tL + 1.35 });
      tl.to('#fim-l i', { y: 0, duration: 0.7, ease: 'expo.out' }, tL + 1.35);
      return { L: L, club: M.club };
    };
    return R;
  };
})();
