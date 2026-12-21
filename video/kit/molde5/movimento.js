(function () {
  var C = K.cena('corpo'), tl = gsap.timeline({ paused: true }), R = K.r5(tl, C), $ = R.$, F = K.F, pt = K.pt, rpt = K.rpt, S = K.FONE.s;
  // vistas da câmera: { x, y, z, cy }: o ponto (x, y) do mundo vai para (540, cy) do quadro com zoom z
  var V = { longe: { x: 540, y: 1131, z: 0.86, cy: 1150 }, cheio: { x: 540, y: 1131, z: 1, cy: 1150 }, perto: { x: 540, y: pt(0, 300).y, z: 1.5, cy: 1100 } };
  R.poe(V.longe);
  var O = R.orbita();

  // ---- 0,0 s · abertura: foto em tela cheia já se mexendo (nada de logo) ----
  tl.fromTo('#pl', { scale: 1.12 }, { scale: 1.02, duration: 3.2, ease: 'none', transformOrigin: '50% 40%' }, 0);
  tl.fromTo('#ct', { scale: 1.2 }, { scale: 1.04, duration: 3.2, ease: 'none', transformOrigin: '50% 60%' }, 0);
  R.titulo('f1', 0.2, 2.6);

  // ---- 2,4 s · o aparelho entra por cima da foto; a foto apaga atrás ----
  tl.to('#cA', { opacity: 0, duration: 0.7, ease: 'power1.inOut' }, 2.5);
  R.entra(2.4); R.reflexo(3.0);
  tl.to('#topoF', { opacity: 1, duration: 0.4, ease: 'none' }, 2.9);
  R.cam(2.4, V.cheio, 1.6, 'power2.out');
  R.titulo('f2', 3.0, 8.6);
  R.toque('#d1', 4.0, pt(201, 300));
  R.cam(4.2, V.perto, 2.2, 'power2.inOut'); R.cam(6.4, V.cheio, 2.4, 'sine.inOut');

  // ---- fecho (3 s): um círculo do quadro vira a bola do logo ----
  tl.to(['#mundo', '#amb'], { opacity: 0, duration: 0.5, ease: 'power1.in' }, C.dur - 3.1);
  R.fechoApp(C.dur - 3, { bolaDe: { x: 540, y: 1100, d: 120 } });

  window.__timelines['corpo'] = tl;
})();
