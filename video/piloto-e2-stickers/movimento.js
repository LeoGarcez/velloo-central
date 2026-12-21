(function () {
  var C = K.cena('corpo'), tl = gsap.timeline({ paused: true }), $ = function (i) { return document.getElementById(i); }, F = K.F, pt = K.pt, rpt = K.rpt, S = K.FONE.s, U = 1.25;

  /* ---------- ferramentas ---------- */
  // título: as palavras sobem de trás de uma linha; saem por cima. Quebra se faltar tempo de leitura (1 s a cada 3 palavras + 0,5 s)
  function titulo(id, t, ate) {
    var ws = document.querySelectorAll('#' + id + ' i'), n = ws.length, cheio = ate - t - 0.55; if (cheio < n / 3 + 0.5) throw new Error('título ' + id + ' curto: ' + cheio.toFixed(2));
    tl.fromTo(ws, { y: 132, rotation: 4 }, { y: 0, rotation: 0, duration: 0.75, ease: 'expo.out', stagger: 0.07, immediateRender: false }, t);
    tl.to(ws, { y: -132, duration: 0.32, ease: 'power3.in', stagger: 0.03 }, ate - 0.38);
  }
  var cv = { x: 0, y: 0, z: 1 };
  function alvo(v) { return { x: (v.cx == null ? 540 : v.cx) - v.x * v.z, y: v.cy - v.y * v.z, scale: v.z }; }
  function cam(t, v, d, e) { tl.to('#mundo', Object.assign(alvo(v), { duration: d, ease: e || 'power3.inOut', force3D: false }), t); }
  function q(p, v) { return { x: 540 + (p.x - v.x) * v.z, y: v.cy + (p.y - v.y) * v.z }; }
  function toque(sel, t, p) { K.toque4(tl, sel, t, { x: p.x, y: p.y }); }

  // órbita lenta da câmera em volta do aparelho (um só escritor; peso = quanto ela aparece)
  var orb = { t: 0 }, peso = { v: 1 };
  function pintaOrb() { var t = orb.t; $('orb').style.transform = 'perspective(2400px) rotateY(' + (peso.v * 5.2 * Math.sin(t * 0.62 + 0.5)).toFixed(4) + 'deg) rotateX(' + (peso.v * 2.1 * Math.sin(t * 0.47 + 1.2)).toFixed(4) + 'deg)'; }
  pintaOrb(); tl.fromTo(orb, { t: 0 }, { t: C.dur, duration: C.dur, ease: 'none', onUpdate: pintaOrb }, 0);

  var V = {
    macro: { x: 505, y: 875, z: 2.75, cy: 900 }, rel: { x: 540, y: 1010, z: 1.22, cy: 1080 }, fin: { x: 560, y: 1020, z: 1.42, cy: 1060 },
    card: { x: 409, y: 1029, z: 1.95, cy: 930 }, folha: { x: 540, y: pt(0, 350).y, z: 1.36, cy: 1030 }, tira: { x: 540, y: pt(0, 548).y, z: 1.46, cy: 1010 },
    grade: { x: 540, y: pt(0, 318).y, z: 1.36, cy: 990 }, baixo: { x: 540, y: pt(0, 505).y, z: 1.36, cy: 1040 }, prevA: { x: 510, y: pt(0, 560).y, z: 1.45, cy: 1060 }, prevB: { x: 490, y: pt(0, 285).y, z: 1.45, cy: 900 }, prevC: { x: 540, y: pt(0, 640).y, z: 1.3, cy: 1080 },
  };
  gsap.set('#mundo', alvo(V.macro));

  /* ---------- 1 · 0,0 – 4,0 · o relógio, de muito perto ---------- */
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; }, st = { e: 4676 }, SALVO = 3.35;
  function pinta() { var e = Math.floor(st.e), s = '1:' + p2(Math.floor((e % 3600) / 60)) + ':' + p2(e % 60); $('w-t1').textContent = s; $('w-t2').textContent = s; $('w-bpm').textContent = String(148 - Math.min(4, Math.floor(st.e - 4676))); }
  pinta(); tl.fromTo(st, { e: 4676 }, { e: 4676 + SALVO, duration: SALVO, ease: 'none', onUpdate: pinta }, 0);
  cam(0, V.rel, 2.0, 'power3.out');
  tl.fromTo('#amb', { scale: 1.5, y: -60 }, { scale: 1.16, y: 0, duration: 4.4, ease: 'power2.out' }, 0);
  titulo('f1', 0.35, 4.0);
  gsap.set('#w-ctl', { x: -206 });
  tl.fromTo('#d0', { x: 400, y: 1190, opacity: 0, scale: 1.2 }, { opacity: 1, scale: 0.86, duration: F(8), ease: 'power2.out', immediateRender: false }, 1.2);
  tl.to('#d0', { x: 690, duration: 0.5, ease: 'power2.inOut' }, 1.5); tl.to('#d0', { opacity: 0, scale: 1.2, duration: F(8), ease: 'power1.in' }, 1.95);
  tl.to('#w-jogo', { x: 206, duration: 0.62, ease: 'power3.inOut' }, 1.5); tl.to('#w-ctl', { x: 0, duration: 0.62, ease: 'power3.inOut' }, 1.5);
  tl.to('#w-d1', { backgroundColor: '#4B5563', duration: F(5) }, 1.85); tl.to('#w-d0', { backgroundColor: '#FFFFFF', duration: F(5) }, 1.85);
  var fin = { x: 700, y: 1030 };
  tl.fromTo('#d1', { x: fin.x + 30, y: fin.y + 60, opacity: 0, scale: 1.25 }, { x: fin.x, y: fin.y, opacity: 1, scale: 1, duration: F(9), ease: 'power3.out', immediateRender: false }, 2.0);
  tl.to('#d1', { scale: 0.78, duration: F(4), ease: 'power2.out' }, 2.35);
  tl.to('#w-enche', { scaleX: 1, duration: 0.95, ease: 'none' }, 2.38);
  cam(2.1, V.fin, 1.3, 'sine.inOut');
  tl.to('#d1', { scale: 1.3, opacity: 0, duration: F(8), ease: 'power2.out' }, SALVO);
  tl.set(['#w-ctl', '#w-dots'], { opacity: 0 }, SALVO); tl.set('#w-salvo', { opacity: 1 }, SALVO);
  tl.fromTo('#w-salvo', { y: 46 }, { y: 0, duration: 0.5, ease: 'expo.out', immediateRender: false }, SALVO);
  tl.fromTo('#luz', { opacity: 0.34, scale: 0.9 }, { opacity: 1, scale: 1.12, duration: 0.18, ease: 'power2.out', immediateRender: false }, SALVO); tl.to('#luz', { opacity: 0.2, scale: 1, duration: 0.7, ease: 'power2.out' }, SALVO + 0.18);
  tl.to('#rel-box', { scale: 1.035, duration: 0.1, ease: 'power2.out' }, SALVO); tl.to('#rel-box', { scale: 1, duration: 0.45, ease: 'power3.out' }, SALVO + 0.1);

  /* ---------- 2 · 4,0 – 7,0 · a tela do relógio vira o card do jogo e o celular se monta em volta ---------- */
  var t2 = 4.0, card = { x: 16, y: 316.4, w: 205.7, h: 112 }, ws = { x: 231, y: 638, w: 618, h: 744, r: 192 }, D2 = 1.15;
  K.morph(tl, '#m1', t2, { de: ws, para: rpt(card, 16), dur: D2, junto: true });
  tl.to('#m1n', { x: 20.7, y: 59.6, scale: 0.2247, duration: D2, ease: 'power3.inOut', force3D: false }, t2);
  tl.to('.m1x', { opacity: 0, duration: 0.24, ease: 'sine.in' }, t2 + 0.06); tl.to('#m1t', { color: '#0B1220', duration: 0.3, ease: 'sine.inOut' }, t2 + 0.45);
  tl.to('#rel', { y: 260, scale: 0.84, opacity: 0, duration: 0.7, ease: 'power2.in', transformOrigin: '540px 1010px' }, t2);
  cam(t2, V.card, 1.25);
  tl.set('#fone', { opacity: 1 }, t2 + 0.2);
  tl.fromTo('#ent', { y: 1250, rotationX: 34, transformPerspective: 2400 }, { y: 0, rotationX: 0, duration: 1.3, ease: 'power3.out', immediateRender: false }, t2 + 0.2);
  tl.fromTo('#fone', { filter: 'blur(16px)' }, { filter: 'blur(0px)', duration: 0.6, ease: 'power2.out', immediateRender: false }, t2 + 0.2); tl.set('#fone', { filter: 'none' }, t2 + 0.82);
  tl.set('#tapa', { opacity: 0 }, t2 + 1.5); tl.to('#m1', { opacity: 0, duration: 0.25, ease: 'sine.inOut' }, t2 + 1.52);
  titulo('f2', 4.35, 7.0); tl.to('#topoF', { opacity: 1, duration: 0.5 }, 4.1); tl.to('#topoF', { opacity: 0, duration: 0.3 }, 9.2);
  cam(5.45, V.folha, 1.5);
  tl.fromTo('#refl i', { x: 0 }, { x: 1900, duration: 1.7, ease: 'sine.inOut', immediateRender: false }, 5.3);
  tl.to('#amb', { scale: 1.3, y: -40, duration: 5, ease: 'sine.inOut' }, 4.4);

  /* ---------- 3 · 7,0 – 9,2 · a faixa dos stickers se solta da tela ---------- */
  titulo('f3', 7.05, 9.35);
  cam(6.85, V.tira, 1.05);
  tl.set('#lev', { opacity: 1 }, 6.95); tl.set('#levs', { opacity: 1 }, 6.95);
  tl.fromTo('#vis', { filter: 'blur(0px) brightness(1)' }, { filter: 'blur(9px) brightness(0.34)', duration: 0.8, ease: 'power2.inOut', immediateRender: false }, 7.0);
  gsap.set('#levs', { transformOrigin: '540px ' + pt(0, 548).y + 'px' });
  tl.to('#lev', { scale: 1.07, boxShadow: '0 70px 120px -10px rgba(0,0,0,0.95)', duration: 0.9, ease: 'power3.inOut' }, 6.95);
  tl.to('#levs', { scale: 1.07, duration: 0.9, ease: 'power3.inOut', force3D: false }, 6.95);
  ['#lv1', '#lv2', '#lv3', '#lv4'].forEach(function (s, i) { tl.to(s, { scale: 1.1, y: -10, duration: 0.2, ease: 'power2.out' }, 7.65 + i * 0.1); tl.to(s, { scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' }, 7.85 + i * 0.1); });
  toque('#d2', 8.75, pt(201, 635));
  tl.to('#lvb', { scale: 0.95, duration: F(4), ease: 'power2.out' }, 8.75); tl.to('#lvb', { scale: 1, duration: 0.3, ease: 'back.out(2)' }, 8.75 + F(4));

  /* ---------- 4 · 9,0 – 13,0 · a câmera entra na faixa e sai numa parede de stories ---------- */
  var t4 = 9.0;
  cam(t4, { x: pt(161, 0).x, y: pt(0, 560).y, z: 5.2, cy: 960 }, 0.72, 'power3.in');
  tl.to('#mundo', { opacity: 0, duration: 0.26, ease: 'power1.in' }, t4 + 0.42); tl.set('#mundo', { visibility: 'hidden' }, t4 + 0.75);
  tl.to('#escuro', { opacity: 0.8, duration: 0.5 }, t4 + 0.3);
  tl.fromTo('#parede', { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none', immediateRender: false }, t4 + 0.66);
  tl.fromTo('#pl', { transformPerspective: 1700, scale: 0.34, rotationX: 46, rotationZ: -15, y: 120 }, { scale: 0.94, rotationX: 27, rotationZ: -8, y: 60, duration: 1.34, ease: 'power4.out', immediateRender: false, force3D: false }, t4 + 0.66);
  tl.fromTo('#ca', { y: 620 }, { y: 30, duration: 2.9, ease: 'power2.out', immediateRender: false }, t4 + 0.66);
  tl.fromTo('#cb', { y: -560 }, { y: 0, duration: 2.9, ease: 'power2.out', immediateRender: false }, t4 + 0.66);
  tl.fromTo('#cc', { y: 520 }, { y: -20, duration: 2.9, ease: 'power2.out', immediateRender: false }, t4 + 0.66);
  titulo('f4', 9.75, 12.75); tl.to('#topoF', { opacity: 0.55, duration: 0.4 }, 9.9); tl.to('#topoF', { opacity: 0, duration: 0.5 }, 12.3);
  tl.to('#pl', { rotationX: 12, rotationZ: -3, y: 180, scale: 1.1, duration: 1.2, ease: 'sine.inOut', force3D: false }, 11.0);
  tl.to('#ca', { filter: 'brightness(0.5)', duration: 0.5 }, 11.8); tl.to('#cc', { filter: 'brightness(0.5)', duration: 0.5 }, 11.8);
  K.toque4(tl, '#d3', 12.15, { x: 520, y: 740 });
  tl.to('#esc', { scale: 0.96, duration: F(4), ease: 'power2.out' }, 12.15); tl.to('#esc', { scale: 1, duration: 0.35, ease: 'power3.out' }, 12.15 + F(4));
  // o story tocado cresce até virar o quadro
  tl.to('#pl', { rotationX: 0, rotationZ: 0, scale: 1 / 0.39, y: 389.5 / 0.39, duration: 1.05, ease: 'power3.inOut', force3D: false }, 12.3);
  tl.to('#esc', { borderRadius: 0, duration: 0.5, ease: 'power2.in' }, 12.85);
  var t5 = 13.36; tl.set('#cena', { opacity: 1 }, t5); tl.set('#stk', { opacity: 1 }, t5); tl.set('#cod', { opacity: 1 }, t5); tl.set('#parede', { visibility: 'hidden' }, t5 + 0.04);

  /* ---------- 5 · 13,0 – 16,0 · braço da raquete: cada barra é um golpe ---------- */
  var NS = 'http://www.w3.org/2000/svg', BY = 391.36;
  function R(r, dy) { return { x: 165 + r[0] * U, y: 800 + (BY + (dy || 0) + r[1]) * U, width: r[2] * U, height: r[3] * U }; }
  var bar = window.D2.raquete.map(function (r) { var e = document.createElementNS(NS, 'rect'), a = R(r); for (var k in a) e.setAttribute(k, a[k]); $('cod').appendChild(e); return e; });
  titulo('f5', 13.1, 16.1);
  tl.fromTo('#hp', { x: 0, scale: 1 }, { x: -50, scale: 1.04, duration: 5.6, ease: 'none', immediateRender: false }, t5);
  tl.fromTo('#hm', { x: 0, scale: 1 }, { x: 0, scale: 1.07, duration: 2.7, ease: 'sine.out', immediateRender: false, transformOrigin: '61% 50%' }, t5);
  // as barras tocam da esquerda para a direita, como golpes acontecendo
  window.D2.raquete.forEach(function (r, i) { var a = R(r), alto = a.height * 1.9 + 24, base = a.y + a.height, t = 13.75 + i * 0.017;
    tl.to(bar[i], { attr: { y: base - alto, height: alto }, duration: 0.14, ease: 'power2.out' }, t); tl.to(bar[i], { attr: { y: a.y, height: a.height }, duration: 0.5, ease: 'power3.out' }, t + 0.14); });
  tl.to('#s-nA', { scale: 1.07, duration: 0.3, ease: 'power2.out' }, 14.7); tl.to('#s-nA', { scale: 1, duration: 0.6, ease: 'power2.inOut' }, 15.1);

  /* ---------- 6 · 16,0 – 19,0 · outro braço: a câmera cruza as costas, os golpes caem ---------- */
  titulo('f6', 16.05, 19.0);
  tl.to('#hm', { x: 330, scale: 1.2, duration: 1.5, ease: 'power3.inOut' }, 15.8);
  tl.to('#hm', { x: 350, scale: 1.24, duration: 1.8, ease: 'none' }, 17.3);
  tl.to('#s-nA', { y: 60, opacity: 0, duration: 0.4, ease: 'power3.in' }, 16.2);
  window.D2.outro.forEach(function (r, i) { var a = R(r); tl.to(bar[i], { attr: a, duration: 0.55, ease: 'expo.out' }, 16.55 + i * 0.011); });

  /* ---------- 7 · 19,0 – 23,0 · treino: o código de barras toma o quadro e se desenha linha por linha ---------- */
  var t7 = 18.85, desce = 104.34, n = bar.length;
  tl.to('#stk .lA', { x: -60, opacity: 0, duration: 0.3, ease: 'power2.in', stagger: 0.04 }, t7 - 0.1);
  tl.to('#s-r3', { opacity: 0, duration: 0.2 }, t7);
  bar.forEach(function (e, i) { var g = window.D2.outro[i]; tl.to(e, { attr: { x: -30 + (i / n) * 1140, width: 4 + g[2] * 1.7, y: 928, height: 1030 }, duration: 0.75, ease: 'expo.inOut' }, t7 + 0.1 + Math.abs(i - n / 2) * 0.004); });
  tl.set('#cB', { opacity: 1 }, t7 + 0.5); tl.to('#cA', { opacity: 0, duration: 0.35, ease: 'none' }, t7 + 0.5);
  tl.fromTo('#qd', { scale: 1.45, rotation: 5 }, { scale: 1.12, rotation: 0, duration: 3.6, ease: 'power2.out', immediateRender: false }, t7 + 0.5);
  titulo('f7', 19.85, 23.1);
  window.D2.treino.forEach(function (r, i) { tl.to(bar[i], { attr: R(r, desce), duration: 0.5, ease: 'expo.inOut' }, 19.85 + i * 0.018); });
  tl.set('#s-r3', { y: desce * U }, 19.9); tl.to('#s-r3', { opacity: 1, duration: 0.3 }, 20.9);
  tl.fromTo('#stk .lC', { opacity: 0, x: 90 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out', stagger: 0.07, immediateRender: false }, 20.95);
  tl.fromTo('#s-nC', { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', immediateRender: false }, 21.45);
  tl.to('#s-nC', { scale: 1.08, duration: 0.3, ease: 'power2.out' }, 22.1); tl.to('#s-nC', { scale: 1, duration: 0.45, ease: 'power2.inOut' }, 22.4);

  /* ---------- 8 · 23,0 – 26,0 · torneio: só o logo fica, e desce para o lugar dele ---------- */
  var t8 = 22.95;
  titulo('f8', 23.15, 26.1);
  bar.forEach(function (e, i) { var a = R(window.D2.treino[i], desce); tl.to(e, { attr: { y: a.y + a.height, height: 0 }, duration: 0.26, ease: 'power3.in' }, t8 + i * 0.003); });
  tl.to('#stk .lC, #stk .fx0, #s-nC', { opacity: 0, x: -50, duration: 0.34, ease: 'power2.in', stagger: 0.02 }, t8);
  tl.to('#qd', { scale: 2.6, duration: 0.62, ease: 'power3.in' }, t8 + 0.02); tl.to('#cB', { opacity: 0, duration: 0.26, ease: 'power1.in' }, t8 + 0.38);
  tl.fromTo('#cC', { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power1.out', immediateRender: false }, t8 + 0.64);
  tl.fromTo('#np', { scale: 1.5, x: 40, y: -250 }, { scale: 1.2, x: 0, y: -300, duration: 2.4, ease: 'power3.out', immediateRender: false }, t8 + 0.6);
  tl.fromTo('#nc', { scale: 1.7, x: 130, y: -250 }, { scale: 1.24, x: 0, y: -300, duration: 2.4, ease: 'power3.out', immediateRender: false }, t8 + 0.6);
  gsap.set('#s-logo', { transformOrigin: 24 * U + 'px ' + 10 * U + 'px' });
  tl.to('#s-logo', { x: 257.4, y: 573.9, scale: 0.8015, duration: 1.05, ease: 'power3.inOut', force3D: false }, t8 + 0.15);
  tl.fromTo('#tor .tr', { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.07, immediateRender: false }, t8 + 0.75);

  /* ---------- 9 · 26,0 – 30,3 · de volta ao celular: a foto entra e traz a cor ---------- */
  var t9 = 25.85, vg = V.grade, n8 = q(pt(222.1, 363.16), vg), s8 = (108 * S * vg.z) / 600 / U;
  tl.to('#tor .tr', { opacity: 0, y: -40, duration: 0.32, ease: 'power2.in', stagger: 0.02 }, t9);
  tl.to('#cena', { opacity: 0, duration: 0.7, ease: 'power1.inOut' }, t9 + 0.1); tl.to('#nc', { scale: 1.45, duration: 0.8, ease: 'power2.in' }, t9 + 0.12);
  tl.set('#amb', { scale: 1.2, y: 0 }, t9); tl.to('#amb', { scale: 1.42, duration: 4.5, ease: 'sine.inOut' }, t9 + 0.02); tl.to('#escuro', { opacity: 0.42, duration: 0.6 }, t9 + 0.1);
  tl.set('#mundo', Object.assign(alvo(vg), { visibility: 'visible', opacity: 1 }), t9);
  tl.set(['#lev', '#levs', '#m1', '#rel'], { display: 'none' }, t9); tl.set('#vis', { filter: 'none' }, t9); tl.set('#t-folha', { opacity: 0 }, t9); tl.set('#t-escolhe', { opacity: 1 }, t9); tl.set('#vazio', { opacity: 1 }, t9);
  tl.to(peso, { v: 0.25, duration: 0.5 }, t9 - 1);
  tl.fromTo('#ent', { y: 1500, rotationX: 38, transformPerspective: 2400 }, { y: 0, rotationX: 0, duration: 1.4, ease: 'power3.out', immediateRender: false }, t9);
  tl.fromTo('#fone', { filter: 'blur(16px)' }, { filter: 'blur(0px)', duration: 0.6, ease: 'power2.out', immediateRender: false }, t9); tl.set('#fone', { filter: 'none' }, t9 + 0.62);
  tl.to('#s-logo', { x: n8.x - 165, y: n8.y - 800, scale: s8, duration: 1.15, ease: 'power3.inOut', force3D: false }, t9 + 0.1);
  tl.to('#vazio', { opacity: 0, duration: 0.3 }, t9 + 1.2); tl.to('#s-logo', { opacity: 0, duration: F(5), ease: 'none' }, t9 + 1.35);
  tl.to(peso, { v: 1, duration: 1.6 }, t9 + 1.5);
  tl.fromTo('#refl i', { x: 0 }, { x: 1900, duration: 1.5, ease: 'sine.inOut', immediateRender: false }, t9 + 0.3);
  titulo('f9', 26.2, 30.2); tl.to('#topoF', { opacity: 1, duration: 0.5 }, t9 + 0.15);
  toque('#d4', 27.5, pt(115, 155));
  tl.to('#som', { opacity: 0.6, duration: 0.5, ease: 'sine.out' }, 27.65); K.folha(tl, '#folha', 27.65, { h: 600, dur: 0.75 }); cam(27.6, V.baixo, 1.0);
  toque('#d5', 28.85, pt(201, 705));
  var tF = 29.05, lad = { x: 212, y: 188.2, w: 170, h: 302.2 };
  K.morph(tl, '#m2', tF, { de: rpt({ x: 31, y: 683, w: 44, h: 44 }, 10), para: rpt(lad, 13), dur: 0.95, junto: true, some: true });
  tl.to('#folha', { y: 600, duration: 0.5, ease: 'power3.in' }, tF + 0.05); tl.to('#som', { opacity: 0, duration: 0.5, ease: 'sine.in' }, tF + 0.15);
  cam(tF, vg, 1.05);
  tl.set('#t-foto', { opacity: 1 }, tF + 0.8);
  var cI = (lad.x + lad.w / 2) * S + 'px ' + (lad.y + lad.h / 2) * S + 'px';
  tl.fromTo('#t-foto', { clipPath: 'circle(40px at ' + cI + ')' }, { clipPath: 'circle(1250px at ' + cI + ')', duration: 0.9, ease: 'power2.inOut', immediateRender: false }, tF + 0.8);
  tl.fromTo('#amb2', { opacity: 0, scale: 1.1 }, { opacity: 0.85, scale: 1.25, duration: 1.2, ease: 'power1.inOut', immediateRender: false }, tF + 0.8);

  /* ---------- 10 · 30,3 – 34,4 · o ladrilho vira a prévia; arrasta; manda ---------- */
  var tA = 31.0, esc9 = function (w) { return (w * S) / 1080; }, pL = pt(212, 188.2), pC = pt(0, 62);
  titulo('f10', 30.35, 34.8);
  toque('#d6', 30.85, pt(296.4, 466.2));
  tl.set('#prev', { opacity: 1 }, tA);
  tl.fromTo('#prev', { x: pL.x, y: pL.y, scale: esc9(170), borderRadius: 13 * 1080 / 170 }, { x: pC.x, y: pC.y, scale: esc9(402), borderRadius: 14 * 1080 / 402, duration: 1.0, ease: 'power3.inOut', immediateRender: false, force3D: false }, tA);
  cam(tA, V.prevA, 1.1); cam(32.5, V.prevB, 1.15); cam(33.75, V.prevC, 0.95);
  tl.set('#t-prev', { opacity: 1 }, tA + 1); tl.to('#prev', { opacity: 0, duration: 0.25, ease: 'sine.inOut' }, tA + 1);
  var tD = 32.55, dy = -314.3 * S, dp = pt(150, 590);
  tl.fromTo('#d7', { x: dp.x + 30, y: dp.y + 60, opacity: 0, scale: 1.25 }, { x: dp.x, y: dp.y, opacity: 1, scale: 1, duration: F(9), ease: 'power3.out', immediateRender: false }, tD - 0.5);
  tl.to('#d7', { scale: 0.8, duration: F(4), ease: 'power2.out' }, tD - 0.14); tl.to('#t-arr', { opacity: 1, duration: F(4), ease: 'none' }, tD - 0.14);
  tl.to('#ds', { y: dy, duration: 0.95, ease: 'power3.inOut' }, tD); tl.to('#d7', { y: dp.y + dy, duration: 0.95, ease: 'power3.inOut' }, tD);
  tl.to('#d7', { opacity: 0, scale: 1.3, duration: F(8), ease: 'power2.out' }, tD + 1.0);
  toque('#d8', 34.65, pt(167, 800));
  tl.to(peso, { v: 0, duration: 0.9, ease: 'sine.inOut' }, 33.3);

  /* ---------- 11 · 34,4 – 38,0 · o story em tela cheia, em cor, com profundidade ---------- */
  var tS = 34.85, s0 = q(pC, V.prevC), e0 = esc9(402) * V.prevC.z;
  tl.fromTo('#story', { opacity: 0 }, { opacity: 1, duration: F(4), ease: 'none', immediateRender: false }, tS);
  tl.fromTo('#story', { x: s0.x, y: s0.y, scale: e0, borderRadius: 14 * 1080 / 402 }, { x: 0, y: 0, scale: 1, borderRadius: 0, duration: 1.1, ease: 'power3.inOut', immediateRender: false, force3D: false }, tS);
  tl.to(['#topo', '#topoF'], { opacity: 0, duration: 0.4 }, tS); tl.set('#mundo', { visibility: 'hidden' }, tS + 1.15);
  tl.fromTo('#y-pl', { scale: 1 }, { scale: 1.05, duration: 3.6, ease: 'sine.inOut', immediateRender: false }, tS + 0.6);
  tl.fromTo('#y-nc', { scale: 1 }, { scale: 1.075, duration: 3.6, ease: 'sine.inOut', immediateRender: false, transformOrigin: '70% 92%' }, tS + 0.6);

  /* ---------- 12 · 38,0 – 41,0 · o logo do sticker vira o logo do fecho ---------- */
  var tL = 38.15, W = 620, p = K.logoCentro(W), host = $('fim'); host.style.left = '0px'; host.style.top = '0px';
  var L = K.logo(host, { w: W }), kS = 267.7 / 618.8, cx = 201.2, cy = 310.9, icx = K.LOGO.tinta.cx * W / 88, icy = 14.2 * W / 88;
  var ini = { x: cx - icx * kS, y: cy - icy * kS, scale: kS }, fimP = { x: p.left, y: p.top, scale: 1 };
  tl.to('#y-res', { opacity: 0, y: -30, duration: 0.35, ease: 'power2.in' }, tL - 0.1);
  tl.to(['#y-cam', '#story .sc'], { opacity: 0, duration: 0.8, ease: 'power1.inOut' }, tL); tl.to('#story', { backgroundColor: '#000', duration: 0.3 }, tL);
  gsap.set('#y-log', { transformOrigin: 24 * 1.144 + 117.5 * 1.144 + 'px ' + (24 + 34) * 1.144 + 'px' });
  tl.to('#y-log', { x: 540 - cx, y: p.top + icy - cy, scale: 1 / kS, duration: 1.05, ease: 'power3.inOut', force3D: false }, tL);
  tl.fromTo('#fim', ini, Object.assign({ duration: 1.05, ease: 'power3.inOut', immediateRender: false, force3D: false }, fimP), tL);
  tl.set('#y-log', { opacity: 0 }, tL + 0.5); tl.set('#fim', { opacity: 1 }, tL + 0.5);
  tl.fromTo(L.arco, { clipPath: 'inset(0% 82% 0% 0%)' }, { clipPath: 'inset(0% 14% 0% 0%)', duration: 0.6, ease: 'power3.inOut', immediateRender: false }, tL + 0.8);
  gsap.set(L.arco, { clipPath: 'inset(0% 82% 0% 0%)' });
  tl.to(L.bola, { scale: 1.12, rotation: 14, duration: F(4), ease: 'power2.out' }, tL + 1.3); tl.to(L.bola, { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)' }, tL + 1.3 + F(4));
  tl.to('#fim-l i', { y: 0, duration: 0.7, ease: 'expo.out' }, tL + 1.1);
  window.__timelines['corpo'] = tl;
})();
