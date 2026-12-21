# Kit de motion · vídeos de dezembro (9 peças)

Um sistema só para as 9 peças: 1080×1920, 30 fps, sem áudio, grade de 136 BPM. Não crie outro.
Exemplo completo em uso: `videos/app-tudo/` (12 cenas). Peça nova: `kit/novo.sh <slug>`.

## 1. HyperFrames: versão fixada

**0.10.20**, sempre por `npx`, sem internet (já está no cache do npx desta máquina):

```bash
hf() { npx --yes --offline hyperframes@0.10.20 "$@"; }   # defina no começo de cada comando (zsh: função, não variável)
hf lint            # dentro de videos/<slug>/
hf check           # lint + layout + tempo de leitura (avisos de TikTok/YouTube podem ser ignorados; os de Instagram, não)
hf snapshot --at 1.5,2.83 --no-end -o snap
```

Não use `hyperframes` sem a versão nem `@latest`. O render vai pelo `kit/render.sh` (seção 9).

## 2. O que tem aqui

| Arquivo | Para quê |
|---|---|
| `kit.css` | fontes locais, palco, temas (`theme-app`, `theme-club`), texto de capítulo, card de tela, recorte, espaço reservado, push do iOS, legenda do Club, aparelho herói, logo |
| `kit.js` | `window.K`: a grade de batidas e os helpers de movimento |
| `relogio.css` | o relógio aprovado (caixa do billboard do Reset + telas fiéis ao SwiftUI) |
| `aparelhos.css` | cópia de `refs/club-eco/devices.css` (celular e notebook modernos, para o Club) |
| `montar.mjs` | lê `cenas.js` e escreve os slots de cena e a duração no `index.html` |
| `novo.sh` | cria `videos/<slug>/` a partir de `molde/` |
| `render.sh` | render com a trava, conferência de quadros e folha 1 fps |
| `medir.sh` | caixa e centro da tinta num quadro (prova de que o logo está no meio) |
| `comp/assinatura-curta.html` | assinatura dos shorts: logo no centro + "@vellooapp" (5 batidas) |
| `molde/` | peça mínima que renderiza: capítulo + card + assinatura curta |
| `img/` | `app-icon.png`, `club-icon-dark.png`, `club-icon.png`, `face-white.png`, `face-cream.png`, `logo-velloo.svg`, `relogio-logo.png` |
| `fonts/`, `vendor/gsap.min.js` | Archivo VF, DM Sans, Creato, Serotiva, Clash; GSAP 3.15 local (nada de CDN) |

## 3. Criar uma peça

```bash
cd /Users/leogarcez/velloo-pecas/dez07
kit/novo.sh short-reset          # cria videos/short-reset/ (cópia do molde + atalhos kit, shots, fotos)
cd videos/short-reset
# 1) edite cenas.js   2) node kit/montar.mjs --criar   3) escreva compositions/<id>.html
```

Dentro da peça, `kit/`, `shots/` e `fotos/` são atalhos para as pastas de cima: escreva `src="shots/jogo/x.png"`,
`src="kit/img/app-icon.png"`. O molde não renderiza no lugar (não tem o atalho `kit`); sempre crie com `novo.sh`.

Se a peça usa o relógio ou aparelhos do Club, acrescente no `<head>` do `index.html` dela:
`<link rel="stylesheet" href="kit/relogio.css" />` ou `<link rel="stylesheet" href="kit/aparelhos.css" />`.

## 4. Cenas e tempos: tudo em batidas, num arquivo só

`cenas.js` é o ÚNICO lugar com duração e ordem:

```js
window.PECA = { slug: 'short-reset', cenas: [
  { id: 'c01-frase', batidas: 4, nota: 'A cada ponto, um recomeço.' },
  { id: 'c02-jogo',  batidas: 14 },
  { id: 'assinatura-curta', batidas: 5, arquivo: 'kit/comp/assinatura-curta.html' },
] };
```

- 1 batida = 13,2353 quadros (0,441 s). Quadro = round(batida × 13,2353). Toda cena começa numa batida inteira.
- Mudou a tabela: `node kit/montar.mjs` (reescreve o trecho entre `CENAS:INICIO` e `CENAS:FIM` do `index.html` e a
  duração da raiz). `--tabela` só imprime batidas, quadros e segundos. `--criar` faz nascer a cena que faltar.
- Nunca edite os slots à mão. Troca de tela a cada 2 ou 4 batidas; texto fica 3 batidas ou mais (≥ 1,2 s).
- Dentro da cena o tempo é local: `var C = K.cena('c02-jogo')` dá `C.b(k)` (segundos da batida k da cena, aceita
  meia batida: `C.b(2.5)`), `C.dur` (duração) e `C.sai` (8 quadros antes do corte, onde começa a saída).
  `K.F(n)` = n quadros em segundos.

### Forma de uma cena (`compositions/<id>.html`)

```html
<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8" /></head><body>
<template>
  <style>
    #c02-jogo { position: absolute; inset: 0; }            /* estilo sempre preso ao id da cena */
  </style>
  <div id="c02-jogo" data-composition-id="c02-jogo" data-width="1080" data-height="1920">
    <div class="palco theme-app">
      <div class="card oc" id="c02-a"><img src="shots/jogo/golpes-tela.png" alt="" /></div>
    </div>
  </div>
  <script>
    (function () {
      var C = K.cena('c02-jogo'), tl = gsap.timeline({ paused: true });
      K.blurIn(tl, '#c02-a', C.b(0));
      K.drift(tl, '#c02-a', C.b(0), C.dur);
      K.outBlur(tl, '#c02-a', C.sai);
      window.__timelines['c02-jogo'] = tl;                  // mesmo id da cena
    })();
  </script>
</template>
</body></html>
```

O id do arquivo, do `data-composition-id`, do `K.cena()` e do `__timelines` é o mesmo. Ids de dentro levam o
prefixo da cena (`c02-…`): todas as cenas moram no mesmo documento.

## 5. Helpers (`K.…`): todos recebem a timeline e o instante

Entrada padrão: `expo.out`, 12–15 quadros. Saída: 8 quadros. `alvo` = seletor, elemento ou lista.
Quem entra depois do começo da cena nasce com `class="oc"` (opacidade 0 no CSS).

| Helper | O que faz | Exemplo |
|---|---|---|
| `K.blurIn` | sai do desfoque (blur 40→0, escala 1,1→1). A entrada padrão | `K.blurIn(tl, '#a', C.b(0))` · opções `{ scale, blur, dur, passo }` |
| `K.slideUp` | sobe de baixo com mola leve | `K.slideUp(tl, '#a', C.b(2), { y: 520 })` |
| `K.cut` / `K.cutOut` / `K.swap` | corte seco na batida (aparece / some / troca A por B) | `K.swap(tl, '#a', '#b', C.b(4))` |
| `K.bump` | pulso curto de escala: dá peso ao corte seco | `K.bump(tl, '#card', C.b(4), { scale: 1.03 })` |
| `K.push3D` | vem girado e de longe e assenta de frente. No máximo 2 por vídeo | `K.push3D(tl, '#a', C.b(0), { ry: -42, rx: 14, z: -900 })` |
| `K.pop` | pulo de mola (reação, chip, selo) | `K.pop(tl, '#chip', C.b(5))` |
| `K.press` | toque no botão: afunda e volta | `K.press(tl, '#bt', C.b(1.5))` |
| `K.words` | texto palavra por palavra; com `sai` também tira | `K.words(tl, '#cap', C.b(0), { passo: K.F(3), sai: C.b(4) - K.OUT })` |
| `K.wordsOut` | só a saída do texto | `K.wordsOut(tl, '#cap', C.b(4) - K.OUT)` |
| `K.scrollIn` | rola a camada de conteúdo (px; negativo sobe) | `K.scrollIn(tl, '#rola', C.b(2), { ate: -650, dur: C.b(4) - C.b(2) })` |
| `K.drift` | deriva leve enquanto a tela está parada | `K.drift(tl, '#a', C.b(0), C.dur, { scale: 1.02 })` |
| `K.count` | número contando (use a classe `num`) | `K.count(tl, '#n', C.b(1), { de: 0, ate: 512, dur: K.F(26) })` |
| `K.fan` | N elementos no mesmo ponto abrem em leque | `K.fan(tl, ['#s1', '#s2', '#s3'], C.b(0), { dx: 250, ang: 8, dy: 34 })` |
| `K.outBlur` / `K.outUp` | saída no desfoque / por cima | `K.outBlur(tl, '#a', C.sai)` |
| `K.logo`, `K.logoCentro`, `K.assinatura` | o logo em peças e a assinatura (seção 8) | |

`K.words` com `tempos: [C.b(0), C.b(0.5), …]` põe cada palavra numa batida. Com número decimal, passe `fmt` ao
`K.count`: `fmt: function (v) { return v.toFixed(2).replace('.', ','); }`.
`K.drift` e `K.bump` usam `scale`/`translate` do CSS, então convivem com `blurIn`/`slideUp` no mesmo elemento.

## 6. Captura como card, recorte e rolagem

**Card.** PNG 1206×2622 vira 760×1652 com raio 46, recorte e fio fino, centrado no quadro:

```html
<div class="card oc" id="c02-a"><img src="shots/home/inicio-limpo-bt-dia.png" alt="" /></div>
```

Escala: 760 / 402 = **1,8905 px por ponto** da tela. Um retângulo do `LEIA.md` da captura (em pontos) vira px
multiplicando por isso; no quadro, some 160 (x) e 134 (y), que é onde o card começa.

**Espaço reservado** (captura que ainda não chegou): `<div class="card vazio oc" data-nome="Lobby · falta 1"
data-arq="shots/matchmaking/"></div>`. Quando chegar, ponha o `<img>` dentro e tire `vazio`, `data-nome` e `data-arq`.

**Recorte** (pedaço da tela que salta: cartão, chip, sticker): `<div class="recorte oc" style="left:…;top:…;width:…;height:…">`
com a MESMA imagem dentro, deslocada, para ele nascer exatamente em cima do original. Exemplo: o cartão do Reset em
`videos/app-tudo/compositions/b06-reset.html`.

**Rolagem em camadas.** Uma captura inteira não rola (aparece o fim da imagem). Peça a captura em camadas: fundo
parado (com o cabeçalho) + conteúdo com alfa. Monte assim (medidas do `LEIA.md` da captura):

```html
<div class="card oc" id="c02-a">
  <img class="fundo" src="shots/jogo/golpes-fundo.png" alt="" />
  <div id="c02-jan" style="position:absolute;left:0;top:253.3px;width:760px;height:1398.7px;overflow:hidden">
    <img id="c02-rola" src="shots/jogo/golpes-conteudo.png" alt="" style="position:absolute;left:0;top:0;width:760px" />
  </div>
</div>
```
```js
K.scrollIn(tl, '#c02-rola', C.b(2), { ate: -345 * (760 / 402), dur: C.b(3.5) - C.b(2) });   // rola 345 pontos
```

A janela começa onde o conteúdo começa na tela (ali, 134 pt). **Troca de camada** (mesma interface, fundo
diferente; gaveta que sobe): `videos/app-tudo/compositions/b02-home.html`.

## 7. Texto

```html
<div class="meio"><div class="cap" id="c01-cap">
  <span class="ln">A cada</span><span class="ln">ponto, um</span><span class="ln">recomeço.</span>
</div></div>
```

- `.cap` = Archivo 800 largura 125, branco, 132 px, entrelinha 0,95, tracking −0,022 em. Uma `.ln` por linha (a
  quebra é sua). `.cap.peso` = peso 900. Tamanho no CSS da cena (`#c01-cap { font-size: 140px }`).
- **A linha mais larga não passa de 900 px** (margem ≥ 90 px de cada lado; acima disso o Instagram corta). Meça:
  `hf snapshot --at <t> --no-end -o snap && kit/medir.sh snap/frame-00-*.png`.
- `.meio` centra no quadro (25 px acima do meio, de propósito). Ciano `#4FD4E3` só em número, barra ou gráfico:
  `<span class="az">9 s</span>`.
- `.apoio` = linha pequena (assinatura, @). `.leg` + `.pil` = legenda do Club (seção 8).

## 8. Componentes prontos

**Assinatura** (logo minúsculo "velloo", o traço azul corre até a bola, linha de apoio). O logo fica no centro
exato do quadro pela tinta, não pela caixa. Copie `videos/app-tudo/compositions/b12-assinatura.html`:

```js
var W = 640, pos = K.logoCentro(W), host = document.getElementById('c09-logo');   // <div class="logo" id="c09-logo">
host.style.left = pos.left + 'px'; host.style.top = pos.top + 'px';
var L = K.logo(host, { w: W });
K.assinatura(tl, L, C.b(0), { tArco: C.b(1), tChega: C.b(2), linha: '#c09-linha', tLinha: C.b(2) + K.F(3) });
```

Depois do render, prove: `kit/medir.sh export/<slug>.mp4 700 1100 <último quadro>` tem de dar centro 540 · 960 (±1).
**Assinatura curta** dos shorts: não copie nada, só ponha na tabela
`{ id: 'assinatura-curta', batidas: 5, arquivo: 'kit/comp/assinatura-curta.html' }`.

**Push do iOS (escuro).** O texto vem do código (`~/velloo-backend/utils/notifications.js`), letra por letra:

```html
<div class="push oc" id="c05-push">
  <img class="ic" src="kit/img/app-icon.png" alt="" />   <!-- Club: kit/img/club-icon-dark.png -->
  <div class="tx"><div class="l1"><b>Sua partida foi chamada</b><span>agora</span></div>
    <div class="l2">…mensagem do servidor…</div></div>
</div>
```
```js
tl.fromTo('#c05-push', { y: -330, opacity: 0 }, { y: 0, opacity: 1, duration: K.F(15), ease: 'back.out(1.25)' }, C.b(4));
```
Fica em y 250; deixe pelo menos 2,5 batidas na tela (o título precisa de ~1 s) e recue a tela de trás (opacidade 0,5 + blur 7).

**Relógio.** Marcação e telas prontas (Iniciar, contagem, em jogo, jogo salvo) em
`videos/app-tudo/compositions/b03-relogio.html`; copie o bloco `.relogio-box` inteiro e troque o prefixo dos ids.
Tamanho por `--zoom` (3 = 696 px de largura). Não use `transform: scale` nele: o texto borra.

**Club.**

```html
<div class="palco theme-club">                      <!-- fechamento: class="palco theme-club fecho" (#0D5C6D) -->
  <div class="leg" id="c03-leg" style="top:262px">as <span class="pil">chaves</span> saem prontas</div>
  <div class="mphone heroi oc" id="c03-fone" style="--h:1190px; top:440px">
    <div class="bz"><div class="scr">
      <img src="shots/club-torneio/chaves-geradas.png" alt="" />
      <div class="isl"><i></i></div><div class="gl"></div>
    </div></div>
    <i class="btn e1"></i><i class="btn e2"></i><i class="btn e3"></i><i class="btn d1"></i>
    <div class="rim"></div>
  </div>
</div>
```

`--h` = altura do aparelho (mínimo 1152 = 60% do quadro; sem legenda use 1370 e `top:275px`). A largura sai sozinha
na proporção da captura. `.pil.ruim` = pílula vermelha do problema (`#FF5A5F`). `K.words` anima a pílula inteira
como uma palavra. O notebook (`.mlap`) está no mesmo CSS, sem preset: dê `left/top/width` no style.

### Short explicativo (rodada 2): definição + passo com legenda numerada

Regras e roteiro: `BRIEF.md`, seção "Shorts explicativos (rodada 2)". Três peças de CSS no `kit.css`:

```html
<!-- "o que é": rótulo com o nome da função + definição (até 4 linhas; linha mais larga ≤ 900 px medida) -->
<div class="meio">
  <div class="rot oc" id="c02-rot">Reset</div>
  <div class="cap def" id="c02-def">
    <span class="ln">O tempo que o seu</span><span class="ln">coração leva pra voltar</span><span class="ln">depois de cada ponto.</span>
  </div>
</div>

<!-- passo: legenda no alto (y 236–450, alinhada pela base) + as telas dentro da .desce (336 px mais baixas) -->
<div class="exp" id="c03-e1"><div class="n oc">2</div>
  <div class="t"><span class="ln">No fim do jogo, o app mostra</span><span class="ln">o seu Reset médio.</span></div></div>
<div class="desce">
  <div class="card oc" id="c03-a"><img src="shots/jogo/golpes-tela.png" alt="" /></div>
  <!-- recortes, toques, push: tudo que é posicionado em px do quadro vai AQUI dentro, com as mesmas contas de antes -->
</div>
```
```js
K.pop(tl, '#c03-e1 .n', C.b(0));
K.words(tl, '#c03-e1 .t', C.b(0), { passo: K.F(2), sai: C.b(5) - K.OUT });   // fica ≥ 4 batidas
```

- `.exp .t` = Archivo 700 largura 108, 56 px, branco. Cabe ~31 caracteres por linha; meça (`kit/medir.sh`).
- `.desce` é só um `translateY(336px)` parado: o card (760×1652, que começava em y 134) passa a começar em y 470 e
  sangra pela base. O GSAP continua dono do transform dos filhos; nunca anime a `.desce`.
- Duas legendas no mesmo quadro nunca: tire a anterior (`sai`) antes de a próxima entrar. Várias `.exp` numa cena
  ocupam o mesmo lugar; cada uma com a sua `.n`.
- O push do kit (`.push`, top 250) cairia em cima da legenda: ponha-o dentro da `.desce` (vai para y 586) e
  corrija o centro dele (`box-sizing: border-box` no id; a `.push` soma o padding).
- O snapshot desenha o texto um pouco mais largo que o render: meça no snapshot e deixe folga.

### Tutorial (rodada 3): um passo = um toque, com o dedo

Regras completas no `BRIEF.md`, seção "RODADA 3". Peças:

```html
<div class="exp" id="c03-e2">
  <div class="n de">2 de 6</div>
  <div class="t"><span class="ln">No fim do jogo, toque em</span><span class="ln"><span class="bt">Usar nos stickers</span>.</span></div>
</div>
<div class="desce" data-layout-allow-overflow>
  <div class="card" id="c03-a">…a tela…</div>
  <div class="dedo" id="c03-d2"><i></i></div>   <!-- irmão do card, DENTRO da .desce -->
</div>
```
```js
K.words(tl, '#c03-e2 .t', C.b(0), { passo: K.F(2), sai: C.b(8) - K.OUT });   // .bt entra inteiro, como uma palavra
K.toque(tl, '#c03-d2', C.b(4), { x: 364, y: 1030 });   // centro do botão, nas coordenadas da .desce; aperta em C.b(4)
```
- `K.toque` mostra o dedo 18 quadros antes do aperto (chega 12 + pousa 6), aperta em `t` (o anel abre) e some 10 quadros
  depois. A tela seguinte deve começar a entrar em `t + K.F(4)`.
- `.bt` = nome do botão igual ao da tela. `.n.de` = contador em pílula ("2 de 6").
- Exemplo que renderiza: `videos/_teste-tut/`.

## 9. Conferir e renderizar

```bash
hf lint && hf check
hf snapshot --at 1.5,4.2,7.9 --no-end -o snap     # meio de CADA cena; abra e OLHE (mais de 9 quadros: contact-sheet-1.jpg, -2.jpg…)
rm -rf snap                                        # apague antes de sair
kit/render.sh <slug>            # prévia: export/<slug>-previa.mp4 + export/<slug>-previa-folha.jpg
kit/render.sh <slug> high       # final:  export/<slug>.mp4 + export/<slug>-folha.jpg
```

`kit/render.sh` espera a trava `.render.lock` (um render por vez na máquina), tira a trava no fim mesmo se der
erro, confere quadros e tamanho contra a tabela e monta a folha de 1 quadro por segundo. Quadro-chave:
`ffmpeg -y -i export/<slug>.mp4 -vf "select=eq(n\,QUADRO)" -frames:v 1 export/quadros/<slug>-<cena>.png`.
O que olhar: nada cortado, texto principal dentro de y 230–1520, fonte certa (letra com serifa ou Helvetica =
fonte não carregou), letra que se lê ≥ 22 px, nenhum quadro parado mais de ~1 s.

## 10. Armadilhas (todas já custaram tempo)

- **Render à mão precisa de `--include-outside-files`**: o `kit` é um atalho para fora da pasta da peça e sem a
  opção o render deixa `kit.js` e o GSAP de fora (erro 404, "sub_timeline_script_failure"). O `render.sh` já passa.
  `lint`, `check` e `snapshot` funcionam sem ela.
- Estado inicial sempre no CSS (`class="oc"`) ou no `fromTo`; nunca `tl.set` no tempo 0. Num segundo movimento
  sobre o mesmo elemento, use `tl.to` ou `fromTo` com `immediateRender: false`.
- Imagem sempre em `<img>`; `url()` em style inline de cena não carrega. `clip-path` na `<div>` que embrulha, não no `<img>`.
- Sem `repeat: -1`, sem `Math.random`, sem `Date.now`. Sem medir o DOM na hora do movimento.
- 3D só com a perspectiva do próprio elemento (`K.push3D`); nunca dois cards num pai com `preserve-3d`.
- O que cresce na tela nasce no tamanho GRANDE e começa reduzido (ampliar com `scale` borra): veja o sticker de `b05-stickers.html`.
- Não centralize com `transform` o que o GSAP anima (o `.card` centra por margem).
- Duração e ordem só em `cenas.js`; depois `node kit/montar.mjs`. A raiz tem 0,25 quadro a menos de propósito
  (o render arredonda para cima).
- Mesma imagem duas vezes na cena gera o aviso `duplicate_media_discovery_risk` no lint: é só aviso.
- `hf check` mede o texto do relógio antes do `zoom` e reclama de letra pequena: a `.relogio` leva `data-layout-ignore`.
- zsh: glob entre aspas (`ls 'snap/'*.png`), e `hf` como função.

## Rodada 4 (08/12): `kit/novo4.sh`, `r4.css`, `r4.js`, `som.mjs`

Regras: `BRIEF.md`, "RODADA 4". Exemplo que renderiza: `videos/_teste-r4/`. Grade de 120 BPM (`bpm: 120` no `cenas.js`): `C.b(1)` = 0,5 s.

```html
<div class="palco theme-app4">            <!-- theme-claro = off-white · theme-club4 = Club -->
  <div class="ct" id="ct"></div>          <!-- contador (só d1) -->
  <div class="fr" id="f1">Escolha um sticker</div>      <!-- frases: FORA do mundo, todas no mesmo lugar -->
  <div class="janela"><div class="mundo" id="mundo">    <!-- a janela some com o aparelho antes da faixa do texto -->
    <div class="fone"><div class="vis"><div class="tela" id="t1"><img …></div><div class="tela oc" id="t2">…</div></div><div class="ilha"></div></div>
    <div class="mf oc" id="m1"><div class="a"></div><div class="b"></div></div>   <!-- elemento que se transforma -->
    <div class="tq" id="d1"></div>                        <!-- toque -->
  </div></div>
</div>
```

| Helper | O que faz |
|---|---|
| `K.pt(x,y)` / `K.rpt({x,y,w,h}, raio)` | ponto / retângulo da captura (402×874) → px do quadro |
| `K.frase(tl, sel, t, ate)` | frase de uma linha; QUEBRA se o tempo legível for menor que palavras/3 + 0,5 s |
| `K.leitura(txt)` | os segundos mínimos, para texto que não é `.fr` |
| `K.contador(tl, '#ct', ['1/6',…], [t…], fim)` | contador do canto |
| `K.cam(tl, '#mundo', t, {x,y,z,cx,cy,dur})` / `K.cheio` | câmera: leva (x,y) a (cx,cy) com zoom z, ease in-out + blur leve. Nunca duas sobrepostas |
| `K.empurra(tl, entra, sai, t, {volta})` · `K.folha(tl, entra, t)` · `K.estado(tl, entra, sai, t)` | navegação como no iPhone · folha que sobe · estado novo da MESMA tela |
| `K.morph(tl, '#m1', t, {de, para, dur, some, junto})` + `K.passa(tl, entra, sai, t, {dur})` | um elemento vira o próximo enquanto a tela velha apaga e DEPOIS a nova acende. `junto: true` quando .a e .b são a mesma foto |
| `K.toque4(tl, '#d1', t, K.pt(x,y))` | toque: círculo suave, aperta em t |
| `K.foco(tl, '#fx', t, {x,y,w,h}, ate)` · `K.realce(tl, '#rl', t, {…})` | notebook: escurece 40% o resto · realce de 1 s (px da tela do notebook) |
| `K.marcaClub(host, w)` | logo do Club centrado pela tinta |

Também servem do kit antigo: `K.count` (número), `K.pop`, `K.press`, `K.scrollIn` (rolagem: `ease: 'none'` para velocidade constante), relógio (`relogio.css`) e notebook (`aparelhos.css`).
Som: `som.json` + `node kit/som.mjs` (tipos no cabeçalho do script); depois do render, `node kit/som.mjs --junta`.
O molde não traz `data-` de nada além de `corpo` e `fecho4-app`; Club: troque a última cena por `{ id: 'fecho4-club', batidas: 6, arquivo: 'kit/comp/fecho4-club.html' }`.

## Rodada 6 (linguagem de cinema; piloto `videos/e2-stickers`)

Regras e direção: `BRIEF.md`, "RODADA 6". Molde que roda: `kit/novo5.sh <slug>` (copia `kit/molde5`). Helpers: `kit/r5.js` (`K.r5(tl, C)` devolve `R`), estilos: `kit/r5.css` (título `.tt`, faixas `#topo`/`#topoF`, `#mundo > #orb > #ent`, celular com aro e reflexo, `.lev`, `.nh`, fecho). Ferramentas: `kit/previa5.sh <slug>` (rascunho + parado + folha), `kit/parado.sh <mp4>` (meta ≤ 15%; piloto 12%, rodada 4 56%), `kit/folha10.sh <mp4> t0 t1 saida.jpg`, `kit/carga.sh [--espera]`, final `kit/cinema.sh <slug>` + `node kit/som.mjs --junta` (dentro da pasta da peça).
