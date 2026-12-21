#!/usr/bin/env node
// Efeitos sonoros sintetizados (grátis, sem banco de sons nem internet) + mixagem final do vídeo.
// Mesma paleta do kit de dezembro (`~/velloo-pecas/dez07/kit/som.mjs`), solta do cenas.js: serve para qualquer vídeo.
//
//   node sfx.mjs --auto video.mp4 -o eventos.json          propõe um "troca" em cada corte do vídeo (revise à mão!)
//   node sfx.mjs eventos.json --video video.mp4 -o som.wav  sintetiza (duração = a do vídeo; ou --dur 30)
//   node sfx.mjs eventos.json --junta video.mp4 -o final.mp4 [--voz narracao.wav | --voz-do-video]
//                                    [--musica faixa.mp3 --musica-de 12 --musica-db -10]
//
// eventos.json: [{ "t": 3.2, "tipo": "toque" }, { "t": 5, "tipo": "riser", "dur": 1.2 }, …]  t em segundos; "g" multiplica o volume.
// Tipos (UMA paleta; regra do José 15/10: som só no que ACONTECE na tela, nada em ícone, brilho ou palavra; até ~1 por segundo):
//   toque (toque na tela) · troca (câmera ou morph grande; o ar passa centrado em t + dur/2) · sobe (folha/elemento que entra)
//   pop (avatar, reação, vaga) · conta (número correndo; dur) · aviso (push) · msg (mensagem) · ok (pronto) · bate (coração)
//   marca (logo no fecho) · impacto (pico, grave seco) · riser (sobe até t + dur, antes do pico) · clique (seco) · obturador (foto)
// Referência de gosto (GUIA 15): esporte sério, Nike/Adidas: pulso, riser, impacto, clique seco, obturador. Nada infantil
// (sino, boing, plink), nada de digitação rápida, nada de room tone em depoimento.
// Mix: só efeitos → pico em −8 dBFS (José põe a música licenciada no Instagram). Com voz/música → −14 LUFS, −1,5 dBTP,
// efeitos e música abaixam sozinhos quando a voz fala (sidechain).
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync, spawnSync } from 'node:child_process';

const arg = process.argv.slice(2);
const opt = (k, d = null) => { const i = arg.indexOf(k); return i >= 0 ? arg[i + 1] : d; };
const tem = k => arg.includes(k);
const dur = f => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());

if (tem('--auto')) {
  const v = opt('--auto'), out = opt('-o', 'eventos.json');
  const txt = spawnSync('ffmpeg', ['-hide_banner', '-i', v, '-vf', 'scale=270:-2,scdet=threshold=8', '-f', 'null', '-'], { encoding: 'utf8' }).stderr || '';
  const ts = [...txt.matchAll(/lavfi\.scd\.time:\s*([\d.]+)/g)].map(m => parseFloat(m[1]));
  const ev = []; let ult = -9;
  for (const t of ts) { if (t - ult < 0.6) continue; ev.push({ t: +Math.max(0, t - 0.35).toFixed(3), tipo: 'troca', nota: `corte em ${t.toFixed(2)} s` }); ult = t; }
  fs.writeFileSync(out, JSON.stringify(ev, null, 1));
  console.log(`${ev.length} trocas propostas em ${out}. REVISE: tire as que não são movimento grande e acrescente toque/pop/ok onde acontece algo.`);
  process.exit(0);
}

const evArq = arg.find(a => a.endsWith('.json'));
if (!evArq) { console.error('uso: node sfx.mjs eventos.json --video v.mp4 | --dur S | --junta v.mp4  (ou --auto v.mp4)'); process.exit(1); }
const video = opt('--junta') || opt('--video');
const DUR = opt('--dur') ? parseFloat(opt('--dur')) : video ? dur(video) : null;
if (!DUR) { console.error('falta a duração: --video, --junta ou --dur'); process.exit(1); }

const SR = 48000, N = Math.round(DUR * SR), TAU = Math.PI * 2, L = new Float32Array(N), R = new Float32Array(N);
let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const add = (t0, len, fn, g = 1, pan = 0) => { const s0 = Math.floor(t0 * SR), n = Math.floor(len * SR), gl = g * Math.min(1, 1 - pan), gr = g * Math.min(1, 1 + pan);
  for (let i = 0; i < n; i++) { const k = s0 + i; if (k < 0 || k >= N) continue; const v = fn(i / SR, len) * Math.min(1, (n - i) / 240); L[k] += v * gl; R[k] += v * gr; } };
const whoosh = (t, len, g, f0, f1, p0 = 0, p1 = 0, curva = p => Math.pow(Math.sin(Math.PI * p), 2)) => { let y1 = 0, y2 = 0; const s0 = Math.floor(t * SR), n = Math.floor(len * SR);
  for (let i = 0; i < n; i++) { const p = i / n, f = f0 * Math.pow(f1 / f0, p), w = TAU * f / SR, al = Math.sin(w) / 2.4, y = (al * rnd() + 2 * Math.cos(w) * y1 - (1 - al) * y2) / (1 + al); y2 = y1; y1 = y;
    const env = curva(p), pan = p0 + (p1 - p0) * p, k = s0 + i; if (k < 0 || k >= N) continue; L[k] += y * env * g * Math.min(1, 1 - pan) * 3; R[k] += y * env * g * Math.min(1, 1 + pan) * 3; } };
const nota = (t, m, g, dec = 5, pan = 0) => { const f = 440 * Math.pow(2, (m - 69) / 12); add(t, 1.1, x => (Math.sin(TAU * f * x) + .22 * Math.sin(TAU * f * 2.01 * x)) * Math.exp(-x * dec) * (1 - Math.exp(-x * 500)), g, pan); };
let lado = 1;
const T = {
  toque: (t, e) => add(t, .09, x => (Math.sin(TAU * (820 + 700 * Math.exp(-x * 80)) * x) * .7 + rnd() * .12) * Math.exp(-x * 75), .13 * (e.g || 1)),
  troca: (t, e) => { lado = -lado; whoosh(t, e.dur || .7, .055 * (e.g || 1), 260, 1500, -.35 * lado, .35 * lado); },
  sobe: (t, e) => whoosh(t, e.dur || .45, .04 * (e.g || 1), 400, 2200),
  pop: (t, e) => add(t, .16, x => Math.sin(TAU * (360 + 480 * Math.exp(-x * 45)) * x) * Math.exp(-x * 28) * (1 - Math.exp(-x * 900)), .14 * (e.g || 1)),
  conta: (t, e) => { const d = e.dur || 1, n = Math.round(d * 14); for (let i = 0; i < n; i++) { const p = i / n; add(t + d * (1 - Math.pow(1 - p, 1.8)), .03, x => Math.sin(TAU * 2300 * x) * Math.exp(-x * 190), .045 * (e.g || 1), .12); } },
  aviso: (t, e) => { nota(t, 81, .085 * (e.g || 1), 6, -.2); nota(t + .09, 88, .085 * (e.g || 1), 5, .2); },
  msg: (t, e) => add(t, .2, x => Math.sin(TAU * (620 + 260 * Math.min(1, x * 18)) * x) * Math.exp(-x * 24) * (1 - Math.exp(-x * 600)), .09 * (e.g || 1)),
  ok: (t, e) => { nota(t, 76, .08 * (e.g || 1), 5, -.15); nota(t + .08, 83, .08 * (e.g || 1), 4, .15); },
  bate: (t, e) => { for (const [d, g] of [[0, .34], [.17, .22]]) add(t + d, .22, x => Math.sin(TAU * (48 + 40 * Math.exp(-x * 40)) * x) * Math.exp(-x * 20), g * (e.g || 1)); },
  marca: (t, e) => { whoosh(t, .6, .05 * (e.g || 1), 300, 1700); nota(t + .9, 76, .07 * (e.g || 1), 3); nota(t + .98, 83, .07 * (e.g || 1), 2.6); },
  impacto: (t, e) => { add(t, .9, x => Math.sin(TAU * (34 + 46 * Math.exp(-x * 18)) * x) * Math.exp(-x * 5.5), .42 * (e.g || 1));
    add(t, .05, x => rnd() * Math.exp(-x * 120), .1 * (e.g || 1)); },
  riser: (t, e) => whoosh(t, e.dur || 1, .06 * (e.g || 1), 250, 5000, 0, 0, p => Math.pow(p, 2.2) * Math.min(1, (1 - p) * 30)),
  clique: (t, e) => add(t, .025, x => (Math.sin(TAU * 3200 * x) * .5 + rnd() * .5) * Math.exp(-x * 300), .16 * (e.g || 1)),
  obturador: (t, e) => { for (const d of [0, .065]) add(t + d, .05, x => rnd() * Math.exp(-x * 140) * (1 - Math.exp(-x * 2000)), .14 * (e.g || 1)); },
};
T.whoosh = T.troca;
const ev = JSON.parse(fs.readFileSync(evArq, 'utf8')).map(e => { if (!T[e.tipo]) throw new Error('tipo desconhecido: ' + e.tipo + ' (veja o cabeçalho)'); if (typeof e.t !== 'number') throw new Error('evento sem "t": ' + JSON.stringify(e)); return e; }).sort((a, b) => a.t - b.t);
for (const e of ev) { if (e.t >= DUR) throw new Error('evento depois do fim do vídeo: ' + JSON.stringify(e)); T[e.tipo](e.t, e); }
const dens = ev.length / DUR;
let pk = 0; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
const alvo = Math.pow(10, -8 / 20), k = pk > 0 ? alvo / pk : 1;
const buf = Buffer.alloc(44 + N * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * k)) * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * k)) * 32767), 46 + i * 4); }
const junta = opt('--junta');
const somWav = junta ? path.join(path.dirname(path.resolve(opt('-o', 'final.mp4'))), path.basename(evArq, '.json') + '.wav') : opt('-o', 'som.wav');
fs.writeFileSync(somWav, buf);
console.log(`${somWav} · ${ev.length} efeitos em ${DUR.toFixed(1)} s (${dens.toFixed(2)} por segundo${dens > 1.1 ? ' — ACIMA de ~1/s: tire alguns' : ''}) · pico −8 dBFS`);
if (!junta) process.exit(0);

const saida = opt('-o', 'final.mp4');
const vozArq = opt('--voz'), vozVideo = tem('--voz-do-video'), mus = opt('--musica');
const inp = ['-i', junta, '-i', somWav]; let n = 2;
const fc = ['[1:a]volume=-3dB[fx0]']; let fx = 'fx0', voz = null, m = null;
if (vozArq || vozVideo) { const src = vozVideo ? '0:a' : `${n}:a`; if (!vozVideo) { inp.push('-i', vozArq); n++; }
  const saidas = 1 + 1 + (mus ? 1 : 0); fc.push(`[${src}]aresample=48000,aformat=channel_layouts=stereo,highpass=f=80,apad[vz];[vz]asplit=${saidas}` + ['[v1]', '[v2]', '[v3]'].slice(0, saidas).join(''));
  voz = 'v1'; fc.push(`[${fx}][v2]sidechaincompress=threshold=0.03:ratio=5:attack=8:release=220[fx]`); fx = 'fx'; }
if (mus) { if (opt('--musica-de')) inp.push('-ss', opt('--musica-de')); inp.push('-i', mus); const src = `${n}:a`; n++;
  fc.push(`[${src}]aresample=48000,aformat=channel_layouts=stereo,volume=${opt('--musica-db', '-10')}dB,afade=t=out:st=${Math.max(0, DUR - 1.5).toFixed(2)}:d=1.5[m0]`);
  m = 'm0'; if (voz) { fc.push('[m0][v3]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[m]'); m = 'm'; } }
const mix = [voz, fx, m].filter(Boolean).map(x => `[${x}]`).join('');
const final = voz || m;
fc.push(`${mix}amix=inputs=${[voz, fx, m].filter(Boolean).length}:normalize=0:duration=longest${final ? ',loudnorm=I=-14:TP=-1.5:LRA=9' : ''},aresample=48000[ao]`);
execFileSync('ffmpeg', ['-v', 'error', '-y', ...inp, '-filter_complex', fc.join(';'), '-map', '0:v', '-map', '[ao]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', DUR.toFixed(4), '-movflags', '+faststart', saida]);
const lu = spawnSync('ffmpeg', ['-nostats', '-i', saida, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' }).stderr || '';
const I = [...lu.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop(), P = [...lu.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].pop();
const out = `${I ? I[1] : '?'} LUFS · pico ${P ? P[1] : '?'} dBTP`;
console.log(`pronto: ${saida} · ${out}${final ? '' : ' (só efeitos: o José põe a música licenciada no Instagram)'}`);
