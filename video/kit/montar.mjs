#!/usr/bin/env node
// Monta o index.html de uma peça a partir da tabela de batidas (cenas.js).
// Rode DENTRO da pasta da peça (videos/<slug>/):
//   node kit/montar.mjs            → reescreve os slots de cena e a duração no index.html
//   node kit/montar.mjs --tabela   → só imprime a tabela (batidas, quadros, segundos)
//   node kit/montar.mjs --criar    → também cria compositions/<id>.html que faltar (cena vazia)
// A grade: 136 BPM a 30 fps; quadro = round(batida × 13,2353). Todo corte de cena cai numa batida inteira.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const FPS = 30; let BPM = 136, QPB = (FPS * 60) / BPM; // cenas.js com bpm: 120 (rodada 4) troca a grade
const Q = (k) => Math.round(k * QPB);
// segundos com 6 casas, truncados (nunca passa do quadro: o clipe aparece no quadro certo)
const seg = (q) => (Math.floor((q / FPS) * 1e6) / 1e6).toString();

const dir = process.cwd();
const arg = new Set(process.argv.slice(2));
const cenasPath = path.join(dir, 'cenas.js');
if (!fs.existsSync(cenasPath)) {
  console.error('montar: não achei cenas.js em ' + dir + ' (rode dentro de videos/<slug>/)');
  process.exit(1);
}
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(cenasPath, 'utf8'), sandbox, { filename: cenasPath });
const P = sandbox.window.PECA;
if (P && P.bpm) { BPM = P.bpm; QPB = (FPS * 60) / BPM; }
if (!P || !Array.isArray(P.cenas) || !P.cenas.length) {
  console.error('montar: cenas.js precisa definir window.PECA = { slug, cenas: [{ id, batidas }, …] }');
  process.exit(1);
}

let a = 0;
const linhas = [];
const tabela = [];
for (const c of P.cenas) {
  if (!c.id || !Number.isInteger(c.batidas) || c.batidas <= 0) {
    console.error('montar: cena inválida em cenas.js (id + batidas inteiras > 0): ' + JSON.stringify(c));
    process.exit(1);
  }
  const q0 = Q(a), q1 = Q(a + c.batidas);
  const arq = c.arquivo || 'compositions/' + c.id + '.html';
  tabela.push({ id: c.id, batidas: c.batidas, de: a, ate: a + c.batidas, q0, q1, t0: q0 / FPS, dur: (q1 - q0) / FPS, nota: c.nota || '' });
  linhas.push(
    `      <div id="el-${c.id}" data-composition-id="${c.id}" data-composition-src="${arq}" ` +
      `data-start="${seg(q0)}" data-duration="${seg(q1 - q0)}" data-track-index="1" data-width="1080" data-height="1920"></div>`,
  );
  if (!fs.existsSync(path.join(dir, arq))) {
    if (arg.has('--criar')) {
      fs.mkdirSync(path.dirname(path.join(dir, arq)), { recursive: true });
      fs.writeFileSync(path.join(dir, arq), cenaVazia(c.id));
      console.log('criei ' + arq);
    } else {
      console.warn('AVISO: falta o arquivo ' + arq + ' (rode com --criar para nascer uma cena vazia)');
    }
  }
  a += c.batidas;
}
const total = Q(a);

const pad = (s, n) => String(s).padEnd(n);
console.log(`\n${P.slug || path.basename(dir)} · ${a} batidas · ${total} quadros · ${(total / FPS).toFixed(2)} s\n`);
console.log(pad('cena', 22) + pad('batidas', 12) + pad('quadros', 14) + pad('segundos', 16) + 'o que é');
for (const r of tabela) {
  console.log(
    pad(r.id, 22) + pad(`${r.de}–${r.ate} (${r.batidas})`, 12) + pad(`${r.q0}–${r.q1}`, 14) +
      pad(`${r.t0.toFixed(2)}–${(r.t0 + r.dur).toFixed(2)}`, 16) + r.nota,
  );
}
console.log('');
if (arg.has('--tabela')) process.exit(0);

const idx = path.join(dir, 'index.html');
let html = fs.readFileSync(idx, 'utf8');
const ini = '<!-- CENAS:INICIO', fim = '<!-- CENAS:FIM -->';
const i0 = html.indexOf(ini), i1 = html.indexOf(fim);
if (i0 < 0 || i1 < 0) {
  console.error('montar: o index.html precisa dos marcadores <!-- CENAS:INICIO … --> e <!-- CENAS:FIM -->');
  process.exit(1);
}
const cab = '<!-- CENAS:INICIO (gerado por kit/montar.mjs a partir de cenas.js; mude lá, não aqui) -->';
html = html.slice(0, i0) + cab + '\n' + linhas.join('\n') + '\n      ' + html.slice(i1);
// duração da raiz = fim da última cena
const antes = html;
// (total − 0,25 quadro): o render conta os quadros com ceil(duração × fps); assim dá exatamente `total`, sem quadro a mais
const durRaiz = seg(total - 0.25);
html = html.replace(/(<div id="peca"[^>]*data-duration=")[^"]*(")/, `$1${durRaiz}$2`);
if (html === antes && !/id="peca"[^>]*data-duration="/.test(html)) {
  console.error('montar: não achei <div id="peca" … data-duration="…"> no index.html');
  process.exit(1);
}
fs.writeFileSync(idx, html);
console.log('index.html atualizado: ' + P.cenas.length + ' cenas, ' + total + ' quadros (data-duration=' + durRaiz + ')');

function cenaVazia(id) {
  return `<!doctype html>
<html lang="pt-BR">
  <head><meta charset="UTF-8" /></head>
  <body>
    <template>
      <style>
        #${id} { position: absolute; inset: 0; }
      </style>
      <div id="${id}" data-composition-id="${id}" data-width="1080" data-height="1920">
        <div class="palco theme-app">
          <div class="card vazio oc" id="${id}-a" data-nome="${id}" data-arq="troque por &lt;img src=&quot;shots/…png&quot;&gt;"></div>
        </div>
      </div>
      <script>
        (function () {
          var C = K.cena('${id}'), tl = gsap.timeline({ paused: true });
          K.blurIn(tl, '#${id}-a', C.b(0));
          K.drift(tl, '#${id}-a', C.b(0), C.dur);
          K.outBlur(tl, '#${id}-a', C.sai);
          window.__timelines['${id}'] = tl;
        })();
      </script>
    </template>
  </body>
</html>
`;
}
