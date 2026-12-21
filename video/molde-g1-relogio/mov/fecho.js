/* CENA 3 · FECHO (27–30 s). Tempos em SEGUNDOS locais (0 = 27 s do vídeo). Mexeu aqui → python3 junta.py.
   O story da cena 2 continua (mesma foto, mesmo sticker, mesma câmera) e o logo do sticker cresce até o centro exato do quadro. */
(function () {
  var C = K.cena('fecho'), tl = gsap.timeline({ paused: true }), R = K.r5(tl, C);

  /* ---------- os MESMOS números de mov/celular.js (lá em pt da tela do app; aqui no quadro) ----------
     A prévia do story (295×524 pt, centro em 201, 383 pt) enche o quadro: 1 pt = 3,6641 px. O sticker é o PNG do app (999×2574 px = 12 px/pt)
     a 0,731 (escala da prévia) × 1,7 (a pinça), com o centro em (125, 405) pt. A cena 2 termina com a câmera 3% para dentro, abrindo devagar. */
  var K0 = 1920 / 524, ESC = 1.7, CX = 125, CY = 405, SW = 60.86 * ESC, SH = 156.8 * ESC, ZF = 1.03;
  function q(px, py) { return { x: 540 + (px - 201) * K0, y: 960 + (py - 383) * K0 }; }
  var f0 = q(53.5, 121), s0 = q(CX - SW / 2, CY - SH / 2), sw = SW * K0, sh = SH * K0;
  gsap.set('#f-foto', { left: f0.x, top: f0.y, width: 295 * K0, height: 1920 });
  gsap.set('#f-stk', { left: s0.x, top: s0.y, width: sw, height: sh });
  gsap.set('#f-story', { scale: ZF, transformOrigin: '540px 960px' });
  tl.to('#f-story', { scale: ZF * 0.985, duration: C.dur, ease: 'none' }, 0);                     // a câmera segue abrindo devagar (como no fim da cena 2)

  // o logo do sticker no quadro: no PNG a tinta do logo começa em (178, 166) px e tem 652 px de largura
  var lx = s0.x + sw * 178 / 999, ly = s0.y + sh * 166 / 2574, lw = sw * 652 / 999;
  var X = 540 + (lx - 540) * ZF, Y = 960 + (ly - 960) * ZF, W = lw * ZF * 88 / 87.827;          // a caixa do logo do kit tem 88 de largura para 87,827 de tinta
  var de = { x: X - 0.026 * W / 88, y: Y, w: W };
  var o = R.fechoApp(0, { logoDe: de, w: 620 });
  gsap.set('#fim', { opacity: 1, x: de.x, y: de.y, scale: de.w / 620 });                         // quadro 0: o logo já está em cima do logo do sticker
  // o traço azul: no quadro 0 está inteiro (como no sticker), some enquanto o logo viaja e o kit desenha de novo no centro (0,8 s)
  gsap.set(o.L.arco, { clipPath: 'inset(0% 14% 0% 0%)' });
  tl.to(o.L.arco, { opacity: 0, duration: 0.22, ease: 'power1.in' }, 0.02);
  tl.set(o.L.arco, { clipPath: 'inset(0% 82% 0% 0%)', opacity: 1 }, 0.7);

  window.__timelines['fecho'] = tl;
})();
