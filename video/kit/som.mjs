#!/usr/bin/env node
// Efeitos sonoros BAIXINHOS da rodada 4 (sem música: a trilha licenciada, 120 BPM, entra no Instagram).
//   node kit/som.mjs            (dentro de videos/<slug>/)  lê som.json e cenas.js → som.wav
//   node kit/som.mjs --junta    também junta em export/<slug>[-previa].mp4 (vídeo copiado, áudio AAC); --voz arq.wav = narração
// som.json: [{ "cena": "corpo", "b": 4, "tipo": "toque" }, …]  b = batida LOCAL da cena (fração vale). "t": segundos absolutos também serve.
// Tipos (uma paleta só): toque (cada toque na tela) · troca (câmera ou morph grande) · sobe (folha/elemento que entra) · pop (avatar, reação,
// vaga) · conta (número correndo; "dur" em s) · aviso (push) · msg (mensagem do chat) · ok (confirmado, pronto) · bate (batimento) · marca (logo no fecho)
// Regra do José (15/10): som só em coisa que acontece na tela; nada em ícone, brilho ou palavra. Até ~1 som por segundo.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { execFileSync } from 'node:child_process';
const dir = process.cwd(), slug = path.basename(dir), arg = process.argv.slice(2);
const sb = { window: {} }; vm.runInNewContext(fs.readFileSync('cenas.js', 'utf8'), sb); const P = sb.window.PECA;
const SPB = 60 / (P.bpm || 136), ini = {}; let a = 0; for (const c of P.cenas) { ini[c.id] = a; a += c.batidas; }
const DUR = a * SPB, SR = 48000, N = Math.round(DUR * SR), TAU = Math.PI * 2, L = new Float32Array(N), R = new Float32Array(N);
let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const add = (t0, len, fn, g = 1, pan = 0) => { const s0 = Math.floor(t0 * SR), n = Math.floor(len * SR), gl = g * Math.min(1, 1 - pan), gr = g * Math.min(1, 1 + pan);
  for (let i = 0; i < n; i++) { const k = s0 + i; if (k < 0 || k >= N) continue; const v = fn(i / SR, len) * Math.min(1, (n - i) / 240); L[k] += v * gl; R[k] += v * gr; } };
const whoosh = (t, len, g, f0, f1, p0 = 0, p1 = 0) => { let y1 = 0, y2 = 0; const s0 = Math.floor(t * SR), n = Math.floor(len * SR);
  for (let i = 0; i < n; i++) { const p = i / n, f = f0 * Math.pow(f1 / f0, p), w = TAU * f / SR, al = Math.sin(w) / 2.4, y = (al * rnd() + 2 * Math.cos(w) * y1 - (1 - al) * y2) / (1 + al); y2 = y1; y1 = y;
    const env = Math.pow(Math.sin(Math.PI * p), 2), pan = p0 + (p1 - p0) * p, k = s0 + i; if (k < 0 || k >= N) continue; L[k] += y * env * g * Math.min(1, 1 - pan) * 3; R[k] += y * env * g * Math.min(1, 1 + pan) * 3; } };
const nota = (t, m, g, dec = 5, pan = 0) => { const f = 440 * Math.pow(2, (m - 69) / 12); add(t, 1.1, x => (Math.sin(TAU * f * x) + .22 * Math.sin(TAU * f * 2.01 * x)) * Math.exp(-x * dec) * (1 - Math.exp(-x * 500)), g, pan); };
let lado = 1;
const T = {
  toque: t => add(t, .09, x => (Math.sin(TAU * (820 + 700 * Math.exp(-x * 80)) * x) * .7 + rnd() * .12) * Math.exp(-x * 75), .13),
  troca: (t, e) => { lado = -lado; whoosh(t, e.dur || .7, .055, 260, 1500, -.35 * lado, .35 * lado); },
  sobe: (t, e) => whoosh(t, e.dur || .45, .04, 400, 2200),
  pop: t => add(t, .16, x => Math.sin(TAU * (360 + 480 * Math.exp(-x * 45)) * x) * Math.exp(-x * 28) * (1 - Math.exp(-x * 900)), .14),
  conta: (t, e) => { const d = e.dur || 1, n = Math.round(d * 14); for (let i = 0; i < n; i++) { const p = i / n; add(t + d * (1 - Math.pow(1 - p, 1.8)), .03, x => Math.sin(TAU * 2300 * x) * Math.exp(-x * 190), .045, .12); } },
  aviso: t => { nota(t, 81, .085, 6, -.2); nota(t + .09, 88, .085, 5, .2); },
  msg: t => add(t, .2, x => Math.sin(TAU * (620 + 260 * Math.min(1, x * 18)) * x) * Math.exp(-x * 24) * (1 - Math.exp(-x * 600)), .09),
  ok: t => { nota(t, 76, .08, 5, -.15); nota(t + .08, 83, .08, 4, .15); },
  bate: t => { for (const [d, g] of [[0, .34], [.17, .22]]) add(t + d, .22, x => Math.sin(TAU * (48 + 40 * Math.exp(-x * 40)) * x) * Math.exp(-x * 20), g); },
  marca: t => { whoosh(t, .6, .05, 300, 1700); nota(t + .9, 76, .07, 3); nota(t + .98, 83, .07, 2.6); },
};
const ev = JSON.parse(fs.readFileSync('som.json', 'utf8')).map(e => { if (!T[e.tipo]) throw new Error('som: tipo desconhecido ' + e.tipo); if (e.t == null && ini[e.cena] == null) throw new Error('som: cena ' + e.cena);
  return { ...e, t: e.t != null ? e.t : (ini[e.cena] + e.b) * SPB }; }).sort((x, y) => x.t - y.t);
for (const e of ev) { if (e.t >= DUR) throw new Error('som: evento depois do fim ' + JSON.stringify(e)); T[e.tipo](e.t, e); }
let pk = 0; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); const k = pk > .5 ? .5 / pk : 1;
const buf = Buffer.alloc(44 + N * 4); buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * k)) * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * k)) * 32767), 46 + i * 4); }
fs.writeFileSync('som.wav', buf); console.log(`som.wav · ${ev.length} efeitos em ${DUR.toFixed(1)} s · pico ${(20 * Math.log10(pk * k || 1e-9)).toFixed(1)} dBFS`);
if (arg.includes('--junta')) {
  const raiz = path.dirname(fs.realpathSync('kit')), vi = arg.indexOf('--voz'), voz = vi >= 0 ? arg[vi + 1] : null;
  let juntou = 0;
  for (const suf of ['', '-previa']) { const v = path.join(raiz, 'export', slug + suf + '.mp4'); if (!fs.existsSync(v)) continue; const out = v.replace('.mp4', '.tmp.mp4');
    const f = voz ? ['-i', voz, '-filter_complex', '[1:a]volume=-3dB[fx];[2:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=80,apad[v];[v]asplit[v1][v2];[fx][v2]sidechaincompress=threshold=0.03:ratio=5:attack=8:release=220[fd];[v1][fd]amix=inputs=2:normalize=0:duration=shortest,loudnorm=I=-14:TP=-1.5:LRA=9[o]', '-map', '0:v', '-map', '[o]'] : ['-map', '0:v', '-map', '1:a'];
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', v, '-i', 'som.wav', ...f, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', DUR.toFixed(4), '-movflags', '+faststart', out]); fs.renameSync(out, v); juntou++; console.log('som dentro de ' + v); }
  if (!juntou) { console.error('som: NÃO achei export/' + slug + '.mp4 nem -previa.mp4: nada foi juntado'); process.exit(1); }
}
