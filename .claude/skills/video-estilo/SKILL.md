---
name: video-estilo
description: Decupa uma referência (Reels, TikTok, YouTube, anúncio, vídeo que o José ou o Leo mandaram, "quero igual a este", "nesse estilo", decupagem de motion escrita pelo José) e faz o vídeo do Velloo sair o mais fiel possível a ela, medindo. Mede planos, tempos, câmera, curvas, tipo de cada transição, texto na tela (OCR), batida da trilha e cor; preenche a ficha REF.md; monta no mesmo tempo; e no fim compara o nosso vídeo com a referência plano a plano. Use SEMPRE que um pedido de vídeo vier com referência, antes de montar.
---

# Referência → vídeo fiel (decupar, montar no tempo, medir)

> **Neste PC (repositório velloo-central).** Esta skill veio do Mac do Leo e foi adaptada: os caminhos abaixo já
> apontam para este repositório. Ferramentas em `video/ferramentas/`, kit de motion em `video/kit/`, regras em
> `video/REGRAS.md` (resumo das memórias), GUIA de peças em `video/GUIA.md` (as seções "GUIA §" citadas), linguagem da rodada 6 em `video/LINGUAGEM.md` (no lugar do
> BRIEF), instalação no Windows em `video/COMO-FAZER.md`, telas reais em `telas/` e `componentes/`, marca em `marca/`.
> O que só existe no Mac (código dos apps, captura de tela nova, fotos autorizadas, o quadro ao vivo, a voz paga):
> diga ao Leo o que falta e peça ao Claude do Mac. Peças ficam em `pecas/<data>-<assunto>/` (fora do git).

Fiel quer dizer: **o mesmo ritmo, a mesma estrutura e o mesmo mecanismo**, plano a plano, com as telas e a
identidade do Velloo. Os tempos, a ordem, a curva dos movimentos, o tipo de passagem, a direção da câmera, onde e como
o texto entra e onde caem os cortes na batida vêm da referência. A marca, o logo, a fonte própria, as imagens, a
música, o texto e os rostos dela não entram nunca (GUIA §3 e §11).

Ferramentas: `S=video/ferramentas`, `PY=voz-venv/Scripts/python`.

## 1. Baixar

- Link aberto (Instagram, TikTok, YouTube/Shorts, X, Vimeo): o `decupar.py` baixa sozinho com `yt-dlp`.
- Privado, pede login ou o yt-dlp falhou: peça o arquivo ao José pelo Telegram ("enviar como arquivo") ou um link do
  Drive aberto. **Nunca** entre em conta nem aceite login para baixar.
- Carrossel/imagem/site: GUIA §3.1 (Chrome só leitura, print).

## 2. Decupar medindo

```bash
$PY $S/decupar.py "<link ou arquivo>" -o refs/<nome>
$PY $S/decupar.py ref.mp4 -o refs/<nome> --de 3 --ate 21              # só o trecho que o José apontou
$PY $S/decupar.py ref.mp4 -o refs/<nome> --recorte 0.06,0.40,0.90,0.24  # vídeo filmado de uma tela: mede só a tela
```

Sai em `refs/<nome>/`: `REF.md` (números + o que preencher), `info.json`, `molde-tempos.json` (planos, textos, batidas
e pancadas em segundos), `folha-NN.jpg` (2 quadros/s), `quadros/` (meio de cada plano), `transicoes/` (cada passagem
em 7 quadros). Leva ~1 a 2 min por 20 s de vídeo, quase tudo no OCR (no Windows o OCR do Mac não existe: use `--sem-ocr` e leia os textos nos quadros).

O que cada número quer dizer:
- **Planos e trocas.** Corte seco, chicote (borrão + movimento), flash, pelo preto, e passagem contínua (morph,
  fusão, zoom que atravessa, desliza). Peça de motion sem corte nenhum (estilo Shopify) vira "momentos" separados
  pelas passagens contínuas: é assim que se lê.
- **Câmera:** em % do quadro por segundo: "aproxima 2,4%/s", "anda p/ direita 50%/s" (50%/s é rápido; 2–5%/s é a
  deriva lenta do kit). Câmera na mão tremendo aparece como deriva. A câmera é lida nos pedaços da imagem que andam
  juntos, então título parado e faixa preta não derrubam a medida (até 21/12 derrubavam: zoom de 15%/s com título fixo
  saía como 4,5%/s; ficha medida antes dessa data: meça de novo antes de comparar). "Dentro do quadro algo se move a
  X%/s" = gente, objeto vindo para a lente ou tela animando, sem ser a câmera: também é mecanismo para copiar.
- **Curva:** "entra rápido e assenta" = `expo.out`/`power3.out`; "acelera para sair" = `power2.in`; "pico no meio" = `power3.inOut`.
- **Texto:** só letra de vídeo (≥ 28 px de altura no quadro de 1080). Altura, y, tempo na tela e "cresce" (palavra a
  palavra ou digitado). Texto cinético que troca muito vira muitos blocos curtos: é real.
- **Trilha:** BPM e regularidade (≥ 0,01 tem pulso, ≥ 0,1 é batida marcada; fala dá ~0,004). "% dos cortes na batida"
  diz se a montagem segue a música. Pancadas = onde a trilha bate (efeitos).

**Os rótulos de transição são palpite; a tira de 7 quadros é a verdade.** Número não substitui olho.

## 3. Olhar tudo e escrever a ficha

1. Abra (Read) TODAS as folhas, todos os `quadros/` e todas as `transicoes/`. Vídeo rápido: tire uma folha a 10 qps
   do trecho (`ffmpeg -ss A -to B -i ref.mp4 -vf "fps=10,scale=216:-2,tile=10x4" -frames:v 1 x.jpg`).
2. Corrija no `REF.md` o que a imagem desmente (tipo de passagem, câmera).
3. Preencha **Leitura**: estrutura (o que acontece nos 2 primeiros segundos, meio, fecho), tipografia (a fonte do kit
   mais parecida: Archivo, Creato, DM Sans, Clash; nunca a deles), camadas e profundidade, acabamento (grão, brilho,
   borrão de movimento), e o que o José/Leo disse que gostou.
4. Preencha **Receita Velloo**: uma linha por plano da referência, no MESMO tempo: o que acontece lá → que tela real
   ou objeto do Velloo faz o mesmo papel → como (helper do kit: `R.cam`, `K.morph`, `K.empurra`, `R.titulo`…, curva, som).
   A receita é do vídeo INTEIRO que vai ser entregue: mudou a duração ou o plano, refaça a receita (receita velha não vale).
5. Mande ao José/Leo, junto com o entendimento do pedido, uma linha com o mecanismo que vai ser copiado e os conflitos (abaixo).

**Mais de uma referência = uma ficha por referência e um papel para cada uma.** O pedido costuma dizer o papel ("um
vídeo assim" = ritmo e estrutura; "dividindo a tela assim" = composição; "com esses efeitos de câmera" = câmera).
Escreva no alto da ficha principal a tabela **O que vem de cada uma**: referência → o que foi pedido dela → em que
planos do nosso entra. O que o Leo ou o José NOMEOU de uma referência é obrigatório e, naquele aspecto, vale mais que a
tabela da seção 4. Se duas brigam no mesmo trecho (uma pede um plano só e calmo, a outra pede a tela dividida ali),
diga qual vence naquele trecho antes de montar.

**A referência vive de filmagem de gente (corrida, jogo, câmera na mão)?** O Velloo só tem telas e três fotos
autorizadas. Diga isso ANTES de montar, em uma linha, com o que vai fazer o papel da filmagem (macro da tela real,
foto em P&B com a câmera empurrando, o objeto que fica enquanto o fundo troca) e quais clipes fariam diferença
(3 ou 4 clipes de 1 a 2 s). Sem os clipes, siga com o que tem: não espere resposta.

## 4. Quando a referência e uma regra do Velloo brigam

A regra vence **só no que ela proíbe**, **no mesmo tempo** da referência, e o conflito é dito antes de montar. O
resto da referência entra inteiro: regra não é motivo para amansar o que ela não proíbe (21/12: vídeo entregue com a
câmera cinco vezes mais fraca que a referência pedida: 1,1 contra 5,8%/s).

- **Corte seco não é chicote.** Se a referência corta seco em planos de 0,4 a 1 s, o nosso corta seco nos mesmos
  tempos. A legenda não troca a cada corte: uma frase atravessa vários planos curtos e cumpre o tempo de leitura.
- **Câmera forte não é giro 3D nem glitch.** Zoom de 15 a 40%/s dentro do plano pode e, se a referência é de câmera,
  é obrigatório. A deriva lenta do kit (2 a 5%/s) não faz esse papel.

| A referência faz | O Velloo faz no lugar (mantendo o tempo do plano) |
|---|---|
| chicote seguido, glitch, giro 3D (Sr. Velloo, 08/12) | um chicote só na passagem mais forte; os outros viram zoom ease-in-out, morph ou blur leve, na mesma duração |
| texto que fica < 1,2 s / abaixo do tempo de leitura | mesmo jeito de entrar (palavra a palavra, máscara), tempo mínimo de leitura; encurte o texto em vez de apressar |
| pílula, cápsula, selo | destaque por cor (`#4FD4E3`) ou peso, sem pílula |
| texto fora de y 230–1520 | mesma composição puxada para dentro da zona segura |
| fundo/cor da marca deles | paleta da conta (App P&B + ciano; Club escuro) com a mesma luz (claro/escuro, um brilho) |
| tela ou produto genérico | captura do app real, recortada ou aproximada para fazer o mesmo papel |
| logo no começo | app em ação no quadro 0; logo só no fim (regra do Sr. Velloo), salvo o José pedir |
| música da referência | só efeitos no ritmo dela; o José põe a faixa licenciada no Instagram |

Se o Leo ou o José disserem "fiel mesmo, ignora a regra X" para aquela peça, vale o que disseram.
**Decupagem de motion escrita pelo José** (tabela de tempos/curvas) é o próprio brief: siga os tempos, as curvas e a
ordem à risca; onde ela se contradiz, entregue as duas versões (GUIA §15).

## 5. Montar no tempo da referência

- Use o `molde-tempos.json`: cortes nos mesmos segundos. Se a duração muda (ex.: 24 s → 40 s), escale os tempos
  igualmente e diga o fator; não estique um plano só.
- Referência com pulso: `bpm: <BPM da referência>` no `cenas.js` do kit (o kit aceita) e as trocas nas batidas que a
  referência usa (`molde-tempos.json` → `batidas`). Sem pulso: corte nos tempos medidos.
- Curva e direção de cada passagem iguais às medidas. Texto na mesma altura relativa e com o mesmo jeito de entrar.
- Efeitos nas mesmas pancadas da referência, só onde algo acontece na tela (`/video-som`, `sfx.mjs`).
- **Desenho do ritmo antes dos cortes.** Conte as trocas da referência em cada quarto do vídeo (o `compara.py`
  mostra). Onde ela é calma (um plano só, com algo trocando DENTRO dele), o nosso é um plano só; onde ela acelera, o
  nosso corta nos mesmos tempos. A virada (calmo → rápido) é a assinatura: sem ela o vídeo não parece com a referência.
- **Câmera da referência dentro do plano.** Cada plano = a câmera PULA para a vista de entrada, chega rápido
  (`expo.out`, 0,3 a 0,5 s, 15 a 25% de zoom) e segue andando devagar na MESMA direção até o corte seguinte. O "soco"
  (escala que assenta) tem de ir na mesma direção do movimento do plano: soco para fora num plano que aproxima anula a
  chegada (soco 1,08 × entrada 0,90 = 0,97: a chegada de 11% vira 3%). Molde: `plano()` em
  `~/velloo-pecas/dez07/videos/g1-relogio/mov/celular.js`.
- **Corte seco na grade de 30 qps.** O tempo de cada corte é um múltiplo de 1/30 s da cena (`Q(quadro)` no molde). O
  render final junta 8 subquadros por quadro: corte em 3,25 s (quadro 97,5) vira um quadro com as duas imagens
  misturadas. A prévia não mostra isso; no FINAL, olhe um quadro antes e um depois de cada corte.
- **Macro da tela real.** Acima de ~1,5× a captura de 3× fica mole: recapture a tela em 8× (`sessao(…, { dsf: 8 })`,
  `cap/macro.mjs` da mesma peça), recorte o card e ponha por cima da captura normal, no mesmo lugar. Com o balanço 3D
  do aparelho (`R.orbita`) o peso tem de ser 0 nesses planos. A vista de ENTRADA do macro também cabe inteira dentro
  da tela: a borda do aparelho aparecendo só no 1º quadro parece defeito.
- Monte o vídeo INTEIRO no tempo da referência (uma composição por cena) e compare o vídeo completo (passo 6). Trecho
  entregue como piloto levou "não" do Leo (21/12): só se ele pedir.

## 6. A trava: medir na PRÉVIA, antes do render final

Medir só depois do vídeo pronto não serve: em 21/12 a medição saiu no fim, deu 5 de 11 cortes (meta 70%) e o vídeo foi
entregue assim mesmo. A medição roda no rascunho (`kit/previa5.sh`), e o render final só sai depois dela.

```bash
# só a PARTE ÚTIL dos dois: o cartão final da referência e o nosso logo ficam de fora (senão o fator de tempo sai errado)
$PY $S/decupar.py refs/ref.mp4 -o refs/<nome>-util --ate <fim útil da referência> --sem-ocr
$PY $S/decupar.py export/<slug>-previa.mp4 -o _revisao/<slug>-medida --ate <fim útil do nosso> --sem-ocr
$PY $S/compara.py refs/<nome>-util _revisao/<slug>-medida -o _revisao/<slug>-compara     # imprime a TRAVA
```

O `compara.py` mede três coisas, e as três contam:

1. **Cortes no tempo da referência** (a trava): ≥ 70% dos cortes dela casados a ±0,15 s. Leia também "Sobram no nosso":
   cada troca nossa que não existe lá tem de ser ação dentro do plano (toque, tela que responde), não corte a mais.
2. **Desenho do ritmo:** trocas por quarto do vídeo, referência × nosso. Trecho calmo dela = trecho calmo nosso.
3. **Força da câmera:** movimento mediano por plano e % de planos fortes (≥ 10%/s). Compare com a referência de
   CÂMERA (rode o `compara.py` contra a ficha dela e leia só essas duas linhas). Meta: pelo menos metade do dela.
   Leia também a lista de planos dela: os picos (chicote de 80 a 200%/s, giro) e o "dentro do quadro" (gente e objeto
   em movimento) não aparecem na mediana. O que deles não entra por regra ou por falta de filmagem é dito na entrega.

Depois dos números, o olho: `pares.jpg` (meio de cada plano: referência à esquerda, nosso à direita) e uma folha a
10 qps de cada corte. E a **Receita linha a linha**: em cada linha escreva o tempo em que aquilo aparece no nosso ou
"não entrou: motivo". Linha sem resposta = o vídeo não está pronto.

Abaixo da meta: ajuste e meça de novo. Se uma regra ou a falta de material impedir de chegar lá, a PRIMEIRA linha da
entrega diz o número e o motivo. Nunca entregue abaixo da meta sem dizer.

Depois do render final: repita a medição (o borrão de movimento pode tirar um corte do lugar por 1 ou 2 quadros) e
olhe, em tamanho real, um quadro antes e um depois de cada corte (imagem misturada = corte fora da grade de 30 qps).

Na entrega vão junto: o lado a lado (referência × nosso nos mesmos instantes) e uma linha com o mecanismo que veio de
cada referência, o que foi trocado por regra do Velloo e a medição ("10 de 11 cortes no tempo da referência; câmera
da segunda metade 13,9%/s contra 5,8 da referência de câmera; 1º quarto: 10 trocas contra 0, por causa da tela dividida").
