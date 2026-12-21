---
name: video
description: Porta de entrada de TODO vídeo do Velloo (Reels, story, vídeo de feed, anúncio, tutorial ou destaque de função do App/Club, "tudo o que o app faz", depoimento, corte de gravação, vídeo a partir de uma referência, trilha, efeitos, narração) e de qualquer ajuste num vídeo já feito. Use SEMPRE que o Leo ou o José pedirem vídeo, ANTES das skills do HyperFrames e do Remotion: diz qual skill do Velloo segue (video-estilo, video-funcao, video-corte, video-som), onde fica o kit, as regras que já derrubaram vídeo e as ferramentas grátis (decupar, cortar, batida, efeitos, voz, conferir). Carrossel e imagem parada seguem o video/GUIA.md.
---

# Vídeo do Velloo: porta de entrada

> **Neste PC (repositório velloo-central).** Esta skill veio do Mac do Leo e foi adaptada: os caminhos abaixo já
> apontam para este repositório. Ferramentas em `video/ferramentas/`, kit de motion em `video/kit/`, regras em
> `video/REGRAS.md` (resumo das memórias), GUIA de peças em `video/GUIA.md` (as seções "GUIA §" citadas), linguagem da rodada 6 em `video/LINGUAGEM.md` (no lugar do
> BRIEF), instalação no Windows em `video/COMO-FAZER.md`, telas reais em `telas/` e `componentes/`, marca em `marca/`.
> O que só existe no Mac (código dos apps, captura de tela nova, fotos autorizadas, o quadro ao vivo, a voz paga):
> diga ao Leo o que falta e peça ao Claude do Mac. Peças ficam em `pecas/<data>-<assunto>/` (fora do git).

Pedido do Leo (20/12/2026): todo vídeo passa por estas skills, e **tudo grátis por padrão**. Elas juntam o que já
existe (regras, kit de dezembro, rodadas recusadas) com as ferramentas desta pasta.

## 1. Qual caminho

| O pedido traz… | Skill | Depois |
|---|---|---|
| uma referência (link, vídeo, "igual a este", decupagem do José) | **`/video-estilo`** primeiro: decupar e medir | a de baixo que couber, montando no tempo da referência |
| uma função do App ou do Club (tutorial "como usar", destaque, anúncio, "tudo o que o app faz") | **`/video-funcao`** | `/video-som` |
| uma gravação de alguém falando (José, gestor, atleta, depoimento) ou um bruto para limpar | **`/video-corte`** | `/video-som` |
| só som: efeitos, faixa licenciada, narração, mixagem | **`/video-som`** | |

Vários ao mesmo tempo: estilo → (função | corte) → som. Ajuste num vídeo pronto: abra o projeto dele em `pecas/` e siga a skill do tipo dele.

## 2. Leia antes (na primeira peça da sessão)

1. `video/REGRAS.md` inteiro (regras do Sr. Velloo, o que já levou "não" e o checklist).
2. `marca/MARCA.md` (cores, fontes, logo) e o `CATALOGO.md` das telas que a peça mostra.
3. `video/LINGUAGEM.md` (a linguagem de motion atual) e `video/kit/LEIA.md`.

**Quem vence quando duas fontes brigam:** o que o Leo/José disse nesta peça > `video/REGRAS.md` > `video/LINGUAGEM.md` > skills do HyperFrames/Remotion. As skills do HyperFrames são referência técnica (API, armadilhas):
o padrão delas (1920×1080, `npx hyperframes@latest`, música em todo filme, HeyGen) **não vale** aqui.

## 3. O que já derrubou vídeo (resumo; o detalhe está em `video/REGRAS.md`)

- **Pedido de vídeo = vídeo COMPLETO na primeira entrega** (Leo, 21/12: "quando eu peço um vídeo eu não quero piloto,
  quero tudo completo, o melhor possível"). A duração pedida inteira, do quadro 0 ao logo, com som. Modular é por dentro
  (uma composição por cena, tempos numa tabela no topo), para ajustar depois. Piloto só quando o Leo pedir, ou em LOTE
  (a primeira peça inteira é o piloto do lote).
- **Referência usada pela metade** (Leo, 21/12: "você usou as inspirações? decupou certinho?"). O vídeo saiu com 5 de
  11 cortes no tempo da referência, a câmera com um quinto da força (1,1 contra 5,8%/s) e a receita do piloto
  reaproveitada; a medição só rodou no fim e não segurou a entrega. Agora ela é uma TRAVA na prévia, antes do render final (`/video-estilo` §6):
  cortes no tempo, desenho do ritmo e força da câmera; cada referência tem o papel dela escrito; o lado a lado vai
  junto na entrega e o que ficou de fora é dito na primeira linha.
- **Antes de montar, a lista do que o vídeo TEM de mostrar**, tirada do pedido e conferida no fim: as telas de cada
  passo (relógio E celular quando o fluxo passa pelos dois), a métrica principal da função (relógio = **Reset**) e o
  desfecho que o pedido nomeia (ex.: "até o compartilhamento dos stickers" = o sticker no story). Faltou um item, não entrega.
- **A tela é a do app que o Leo usa HOJE.** Captura envelhece (o sticker mudou em 15/12): confira a data no `CATALOGO.md`
  da tela. O fluxo do relógio de 21/12 (jogo com o Reset, "Seu story", stickers exportados) está em `video/shots/g1/`.
  Falta uma tela ou um estado: peça ao Claude do Mac, não desenhe.
- **Aparelho bonito:** relógio e celular são render 3D (`video/molde-g1-relogio/assets/relogio3d` e `celular3d`, cada um
  com `meta.json` e `LEIA.md`), com a captura real na tela. O relógio desenhado em CSS levou "tá feio".
- **Tela de app = captura do app real** (as de `telas/`). Réplica desenhada levou "o mock tá bem ruim".
  Aparelho em moldura moderna, na proporção real, tela inteira, de frente.
- **Só o que está no ar.** Conferir no código da versão da loja; o que não existe vira adaptação dita ao Leo com `arquivo:linha`.
- **A câmera nunca para** (rodada 4 recusada: "parece que não usou motion, cara de claude"). Quem fica parado é o
  título. Meta: ≤ 15% do tempo quase parado, nenhum trecho ≥ 1 s fora o respiro do logo.
- **Regras do Sr. Velloo (08/12):** texto de uma linha, ≤ ~6 palavras, sempre no mesmo lugar, na tela ≥ 1 s a cada 3
  palavras + 0,5 s; uma ação por vez; transição que conecta (morph, zoom ease-in-out, blur leve); nada de whip pan
  seguido, glitch, giro 3D; começa com o app em ação (sem logo); logo no fim com 1 s de respiro; **nada de pílula**.
- **Paleta pela conta:** App em P&B com `#4FD4E3` só em número/detalhe e as cores reais dentro das telas; Club escuro
  (`#0D5C6D`/`#062830`), `#16B0C4` só acento.
- **Tutorial ≠ propaganda.** Destaque de função = "Como …", um passo = um toque no botão de verdade.
- **Club mostra o painel no computador** em pelo menos metade do tempo.
- **Gente:** só as fotos de `video/fotos/` (homem de costas, Nay e a jogadora ruiva); nomes fictícios do kit; nenhuma arena ou atleta real; "você", nunca "tu"; sem preço do Velloo.
- **Zona segura do Reels:** nada essencial fora de y 230–1520 (9:16). Logo do fecho no centro exato, medido.
- **Som:** funciona sem som; efeitos baixinhos e só no que acontece na tela; música sintetizada levou "não": a
  entrega padrão é só com efeitos e o José põe a faixa licenciada no Instagram.

## 4. Onde as coisas ficam

- **Kit vivo:** `video/kit` (o nome é histórico; é o kit atual). Peça nova: `kit/novo5.sh <slug>` →
  `videos/<slug>/`. Prévia `kit/previa5.sh <slug>`, final `kit/cinema.sh <slug>` (um render por vez, trava própria).
  Carga da máquina: `kit/carga.sh --espera` antes de captura, snapshot ou render.
- **HyperFrames fixado:** `hf() { npx --yes --offline hyperframes@0.10.20 "$@"; }`. Nunca `@latest`.
- **Molde de gente falando + motion:** `video/LINGUAGEM.md (molde de gente falando: só no Mac)` (`RECEITA.md`).
- **Entrega:** `pecas/export/<AAAA-MM-DD-assunto>/` (Reels `<conta>-<assunto>-<formato>.mp4`).
- **Referências:** `refs/<nome>/` dentro do projeto da peça (decupagem junto).

## 5. Ferramentas grátis desta skill

```bash
S=video/ferramentas
PY=voz-venv/Scripts/python     # tem numpy, soundfile e o Kokoro; o python3 do sistema não tem numpy
```

| Script | Faz | Skill que usa |
|---|---|---|
| `$PY $S/decupar.py <link-ou-arquivo> -o refs/x` | decupagem MEDIDA: planos, câmera (lida nos ladrilhos que andam juntos: título parado não derruba a medida), curva, transições, texto (OCR do Mac), batida, cor, imagens. `--ate` = só a parte útil | video-estilo |
| `$PY $S/compara.py refs/x _revisao/nosso -o _revisao/cmp` | a TRAVA (na prévia): cortes no tempo da referência (meta 70%), desenho do ritmo por quarto, força da câmera, o que ajustar, quadros lado a lado | video-estilo |
| `python3 $S/corte.py bruto.mp4 -o corte/` | corta pausa, frase recomeçada e gaguejo; legenda .srt e palavras com tempo | video-corte |
| `$PY $S/batida.py faixa.mp3` | BPM e batidas de uma faixa licenciada; encaixa tempos na batida | video-som |
| `node $S/sfx.mjs eventos.json --junta v.mp4 -o final.mp4` | efeitos sintetizados (paleta única) + mixagem com voz/música, −14 LUFS | video-som |
| `$PY $S/narrar.py "texto" -o narracao.wav` | narração Kokoro (pf_dora) + tempo de cada palavra | video-som, video-funcao |
| `bash $S/conferir.sh v.mp4 -o _revisao [--fala] [--fecho 700-1100]` | conferência final: tamanho, 50 MB, parado, volume, buracos de fala, folha com a régua, logo no centro | todas |

**Pago só com pedido do Leo naquela peça e chave no `.env local fora do git`.** HeyGen (o `/media-use` oferece avatar e voz da
HeyGen: não use), ElevenLabs, Higgsfield e licença do Remotion ficam de fora por padrão. Sem chave, siga no grátis
sem perguntar. Do `/media-use` valem só os caminhos locais (ffmpeg, whisper, LUTs, recorte de fundo).

## 6. Fluxo de toda peça

1. **Entender** numa mensagem: conta, formato, duração, ideia em uma frase, cenas previstas. No máximo UMA pergunta.
   Conflito entre o pedido/referência e uma regra do Velloo: diga em uma linha o que vai fazer no lugar.
2. **Quadro:** pedido de vídeo entra no quadro de versões (`/quadro`), como os de dezembro; muda quando vai para "testar".
3. **Produto:** cada coisa que o roteiro mostra existe na versão da loja? Rótulos letra por letra do código.
4. **Referência** → `/video-estilo`. **Montar** → `/video-funcao` ou `/video-corte`. Monte o vídeo INTEIRO, na duração
   pedida, uma composição por cena (é o que deixa ajustar depois). Nada de piloto, salvo pedido do Leo.
5. **Prévia** = o vídeo inteiro em rascunho + folha, mandada assim que existe (GUIA 14: todo render vai ao José na hora,
   com uma linha do que falta). Peça do Club: o José aprova a prévia antes do final. **Houve referência: a trava da
   `/video-estilo` §6 roda aqui**, na prévia; o render final só sai depois dela.
6. **Som** → `/video-som`.
7. **Final:** render, `conferir.sh`, checklist do GUIA 13 (a comparação com a referência já passou na prévia; repita
   no final só para registrar o número). Logo medido no centro.
8. **Entrega** (GUIA 14) e **fim de rodada:** anote o que mudou em `notas-do-pc/` e avise o Leo (o Claude do Mac grava a regra nova).

## 7. Máquina

PC com Windows e a placa de vídeo ocupada com treino de IA: um render por vez e um Chromium por vez. Nada de
push neste repositório sem o Leo pedir; peças ficam em `pecas/`, fora do git.
