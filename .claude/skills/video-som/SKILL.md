---
name: video-som
description: Som de vídeo do Velloo, tudo grátis e local: efeitos sintetizados no tempo das ações (paleta única, esporte sério), corte na batida de uma faixa licenciada que o José mandar, narração com voz Kokoro e tempo de cada palavra, mixagem com voz e música abaixando sozinhas, e medida final (−14 LUFS). Use no fim de todo vídeo, ou quando pedirem trilha, efeitos, whoosh, voz, locução ou "o som está ruim".
---

# Som: efeitos, batida, voz e mix (grátis)

> **Neste PC (repositório velloo-central).** Esta skill veio do Mac do Leo e foi adaptada: os caminhos abaixo já
> apontam para este repositório. Ferramentas em `video/ferramentas/`, kit de motion em `video/kit/`, regras em
> `video/REGRAS.md` (resumo das memórias), GUIA de peças em `video/GUIA.md` (as seções "GUIA §" citadas), linguagem da rodada 6 em `video/LINGUAGEM.md` (no lugar do
> BRIEF), instalação no Windows em `video/COMO-FAZER.md`, telas reais em `telas/` e `componentes/`, marca em `marca/`.
> O que só existe no Mac (código dos apps, captura de tela nova, fotos autorizadas, o quadro ao vivo, a voz paga):
> diga ao Leo o que falta e peça ao Claude do Mac. Peças ficam em `pecas/<data>-<assunto>/` (fora do git).

`S=video/ferramentas`, `PY=voz-venv/Scripts/python`.

## 1. Princípios (todos já custaram uma rodada)

- O vídeo **funciona sem som**; som é bônus. Efeitos **baixinhos** (Sr. Velloo).
- Som só no que **acontece na tela**: toque, troca grande, algo que entra, número correndo, push, pronto. Nada em ícone,
  brilho ou palavra comum. Até ~1 efeito por segundo (15/10: "não exagere").
- Gosto: esporte sério (Nike/Adidas): pulso, riser, impacto, clique seco, obturador. **Nunca** sino, boing, plink,
  digitação metralhadora, room tone/cama de ruído em fala.
- **Música:** sintetizada levou "pesada" e "piorou" (08/10); da internet nunca. Padrão = entregar **só com efeitos** e
  o José põe a faixa licenciada no Instagram. Se ele mandar a faixa, cortar na batida dela (seção 3).
- Soco de zoom (punch) leva um whoosh curto, lados alternados (13/10).

## 2. Efeitos

Peça do kit de dezembro (tem `cenas.js`): `som.json` + `node kit/som.mjs --junta` de dentro de `videos/<slug>/` (mesma paleta).
Qualquer outro vídeo:

```bash
node $S/sfx.mjs --auto video.mp4 -o eventos.json      # propõe "troca" nos cortes: REVISE (tire, acrescente toque/pop/ok)
node $S/sfx.mjs eventos.json --junta video.mp4 -o final.mp4                     # só efeitos (pico −8 dBFS)
node $S/sfx.mjs eventos.json --junta video.mp4 -o final.mp4 --voz narracao.wav   # com narração
node $S/sfx.mjs eventos.json --junta video.mp4 -o final.mp4 --voz-do-video       # gravação de fala (video-corte)
node $S/sfx.mjs eventos.json --junta video.mp4 -o final.mp4 --musica faixa.mp3 --musica-de 12 --musica-db -10
```

`eventos.json`: `[{ "t": 3.2, "tipo": "toque" }, { "t": 5.0, "tipo": "riser", "dur": 1.2 }, { "t": 6.2, "tipo": "impacto" }]`
(`t` em segundos; `g` multiplica o volume). Tipos: `toque` · `troca` (o ar passa centrado em t + dur/2) · `sobe` · `pop`
· `conta` (dur) · `aviso` · `msg` · `ok` · `bate` · `marca` (logo no fecho) · `impacto` · `riser` (sobe até t + dur) · `clique` · `obturador`.
Tempos: leia do `movimento.js`/timeline da peça ou de `palavras.json`; com referência, das pancadas do `molde-tempos.json`.
O script avisa se passar de ~1 efeito por segundo.

## 3. Faixa licenciada: cortar na batida

```bash
$PY $S/batida.py faixa.mp3 --de 12 --ate 42          # BPM, 1ª batida, regularidade, faixa.batidas.json
$PY $S/batida.py faixa.mp3 --encaixa 1.9,4.1,7.3     # leva cada corte para a batida mais perto
```

Kit: `bpm: <BPM>` no `cenas.js` e a 1ª cena na 1ª batida; toda troca e todo título numa batida (ou meia). Medir no
arquivo final com `decupar.py` ("% dos cortes na batida") e mandar a tabela corte × batida se o José pedir.
Regularidade < 0,01 = sem pulso: corte pela fala/movimento.

## 4. Voz

- **Grátis (padrão):** `$PY $S/narrar.py roteiro.txt -o narracao.wav [--voz pf_dora|pm_alex|pm_santa] [--vel 0.82]`.
  Uma frase por linha; grava `narracao.palavras.json` com o tempo de cada palavra (legenda e toques na palavra).
  "Velloo" é lido certo (vira "Vélo" na fala). Projeto com tabela de falas e pausas por cena: `videos/f2-entrar/voz.py` do kit.
- **Gravação de alguém:** `/video-corte`.
- **Paga (ElevenLabs):** só no Mac do Leo e só com pedido dele naquela peça. Aqui, Kokoro (grátis).

## 5. Medir antes de entregar

`bash $S/conferir.sh final.mp4 -o _revisao [--fala]`: só efeitos ≈ pico −8 dBFS; com voz ou música −14 LUFS e
≤ −1,5 dBTP; fala sem buracos > 0,1 s. Ninguém ouve por mim: diga na entrega que o som foi medido, não ouvido.
