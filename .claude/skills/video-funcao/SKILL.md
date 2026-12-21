---
name: video-funcao
description: Vídeo de função do App do jogador ou do Velloo Club, com as telas reais do app em motion (HyperFrames, kit de dezembro): tutorial "como usar" para os destaques, destaque/anúncio de uma função, vitrine "tudo o que o Velloo faz", vídeo do Club com o painel no computador, com ou sem narração. Use quando o pedido de vídeo for sobre o que o produto faz (stickers, Reset, Vrating, achar jogo, torneio, grupos, feed, relógio, agenda, chaves, painel…), depois da skill video.
---

# Função do App/Club em vídeo (telas reais, motion do kit)

> **Neste PC (repositório velloo-central).** Esta skill veio do Mac do Leo e foi adaptada: os caminhos abaixo já
> apontam para este repositório. Ferramentas em `video/ferramentas/`, kit de motion em `video/kit/`, regras em
> `video/REGRAS.md` (resumo das memórias), GUIA de peças em `video/GUIA.md` (as seções "GUIA §" citadas), linguagem da rodada 6 em `video/LINGUAGEM.md` (no lugar do
> BRIEF), instalação no Windows em `video/COMO-FAZER.md`, telas reais em `telas/` e `componentes/`, marca em `marca/`.
> O que só existe no Mac (código dos apps, captura de tela nova, fotos autorizadas, o quadro ao vivo, a voz paga):
> diga ao Leo o que falta e peça ao Claude do Mac. Peças ficam em `pecas/<data>-<assunto>/` (fora do git).

Ferramentas: `S=video/ferramentas`, `PY=voz-venv/Scripts/python`,
kit em `K=video (kit em video/kit)` (leia `kit/LEIA.md` e o `BRIEF.md`, "RODADA 6").

## 1. Que vídeo é (decide a estrutura)

| Tipo | Quando | Estrutura |
|---|---|---|
| **Tutorial** ("Como …") | destaques do @vellooapp, "as pessoas não acham o botão", Sr. Velloo | começa numa tela que a pessoa conhece (Início, fim do jogo); **um passo = um toque**, com o dedo no botão de verdade e a tela seguinte entrando como no app; legenda de instrução com o nome do botão igual ao da tela; 2,6–4,4 s por passo; 25–50 s; sem gancho, slogan nem definição |
| **Destaque / anúncio** | pedido de anúncio, Reels de uma função | app em ação no quadro 0; título de 2–4 palavras parado enquanto a câmera anda; cada cena nasce de um objeto da anterior; o ganho dito pelo produto, não contra outros apps |
| **Vitrine** ("tudo o que o Velloo faz") | Reels geral | peça ao José a LISTA e a ORDEM das funções antes; cada função pronta (~4–7 s, sem simular espera nem número subindo), só a tela de início e a principal; capítulos curtos |
| **Club** | qualquer peça do Club | o **painel no computador ≥ metade do tempo**; celular onde a coisa é do celular (push, inscrição pelo link, Club no bolso); um momento com computador e celular mostrando o mesmo dado; entrega em PRÉVIA para o José |

Carrossel de função (imagem) é outra coisa: GUIA §8.2 (apresentação, sem "passo 1/2/3").

## 2. Conferir o produto

- O que cada produto faz e o que está no ar: `produtos/` (quadro em `produtos/quadro.md`). Nome de botão e texto de
  tela letra por letra: o `CATALOGO.md` de `telas/app`, `telas/club` ou `telas/painel`. Não achou: não invente; diga
  ao Leo e peça ao Claude do Mac.

## 3. Telas (neste PC não se captura)

- Use as capturas de `telas/` (cada tela com nome e código no `CATALOGO.md`) e `componentes/`. Elas saíram do código
  atual com dados de teste. Tela nova, outro estado ou captura em camadas (fundo + conteúdo com alfa): peça ao Claude
  do Mac, que captura e sobe aqui.
- Gente: nomes fictícios do kit (`video/REGRAS.md`); as fotos autorizadas estão em `video/fotos/`.
- **Fluxo do relógio (21/12):** telas do VellooWatch em `video/molde-g1-relogio/assets/w/` (capturas do simulador ampliadas;
  só o que anda, cronômetro, bpm, kcal, contagem e hora, é texto vivo por cima) e as do celular em `video/shots/g1/`
  (jogo com o Reset, "Seu story", folha "Fundo do story", stickers exportados pelo app). Medidas no `LEIA.md` do molde.
- **Aparelhos:** render 3D em `video/molde-g1-relogio/assets/relogio3d` e `assets/celular3d` (sombra, corpo, brilho/frente,
  `meta.json` com o retângulo da tela). Use esses; o aparelho desenhado em CSS levou "o relógio tá feio".

## 4. Montar (linguagem da rodada 6)

```bash
cd $K && kit/novo5.sh <slug>        # videos/<slug>/ a partir de kit/molde5 (já roda)
```

Peça curta (até ~15 s): copie o jeito de `video/piloto-e2-stickers` (`movimento.js`, `compositions/corpo.html`, `peca.css`),
uma composição `corpo`. **Peça de 20 s ou mais: uma composição por cena**, como `video/molde-g1-relogio` (`compositions/<cena>.html`
+ `mov/<cena>.js`, tabela `T` de tempos no topo; cada cena começa na MESMA pose em que a anterior termina, e o `--criar` do
`montar.mjs` faz nascer a cena nova). Tempos em segundos, `python3 junta.py` embute, duração em `cenas.js` +
`node kit/montar.mjs`. Sempre o vídeo inteiro na duração pedida (sem piloto, salvo pedido do Leo).

Armadilhas de várias cenas no mesmo documento (todas custaram tempo em 21/12):
- ids com prefixo da cena (`r-…`, `c-…`); classe nova conferida contra o kit (procure `.nome` em `kit/*.css`): uma `.ct`
  minha herdou `z-index:20` da `.ct` do kit e escondeu a barra de status e a ilha do celular.
- `R.cam`/`R.poe`/`R.fechoApp` procuram `#mundo`, `#fimbg`, `#fim`, `#fim-l` no documento inteiro: com mais de uma cena,
  escreva a câmera da cena (`tl.to('#c-mundo', R.alvo(v))`) e crie os três ids do fecho no HTML da última.
- erro de JS no script da cena (ex.: checagem de tempo de leitura que lança erro) deixa a cena parada no quadro 0 sem aviso;
  dois tweens ao mesmo tempo na mesma propriedade erram no snapshot (seek) mesmo que o render acerte.
- número que corre (cronômetro, contador) muda só na grade de 30 qps (`Math.floor(t * 30 + 1e-4) / 30`): o `kit/cinema.sh` junta
  5 quadros de 240 qps em cada quadro final e número trocando no meio vira dígito borrado. A prévia (30 qps) não mostra isso:
  olhe um quadro do FINAL em tamanho real onde há número correndo.

Ajudantes do kit: `var R = K.r5(tl, C)`: `R.titulo`, `R.cam`, `R.orbita`, `R.entra`, `R.reflexo`, `R.toque`,
`R.fechoApp`/`R.fechoClub`; do r4 `K.morph`, `K.passa`, `K.empurra`, `K.folha`, `K.estado`, `K.count`, `K.pt`/`K.rpt`.
**Não edite `kit/`**: defeito do kit vai no relatório e se contorna na peça.

Os 10 pontos da linguagem (BRIEF, rodada 6): câmera nunca para (deriva `sine.inOut` + passagens `power3.inOut`
0,8–1,4 s); título 2–4 palavras, ≤ 900 px, mesmo lugar, nunca se mexe depois de pousar; cada cena nasce de um objeto
da anterior (morph ou a câmera mergulhando); profundidade (foto P&B com recorte e paralaxe, aparelho com órbita e
reflexo, pedaço da tela que se solta do vidro); pelo menos duas vezes o conteúdo sai da moldura; uma ação por vez;
letra citada ≥ 28 px; abertura em movimento com o app funcionando nos 3 primeiros segundos; fecho de 3 s recebendo um
objeto da última cena, logo ≥ 1 s parado; App P&B com azul só em número/detalhe, Club `.r5 club`.

Narração (tutorial do Club, "como entrar"): `$PY $S/narrar.py roteiro.txt -o narracao.wav` (Kokoro `pf_dora`, grátis)
dá o tempo de cada palavra; a legenda segue a fala em blocos de 2–4 palavras e cada toque cai na palavra que o diz.

Com referência: monte no tempo do `molde-tempos.json` (`/video-estilo`).

## 5. Prévia, conferência e final

```bash
cd $K && kit/carga.sh --espera && kit/previa5.sh <slug>      # rascunho + tempo parado + folha 1 qps
bash kit/folha10.sh export/<slug>-previa.mp4 <t0> <t1> _revisao/<slug>-<passagem>.jpg   # TODA passagem, quadro a quadro
```

Olhe tudo. Defeitos que já voltaram: toque ou texto abaixo de y 1520; buraco de > 0,5 s sem título; trecho que "lê como
slide"; duas interfaces em dupla exposição; metade de baixo vazia; letra pequena no desfecho; título dizendo uma ordem
e a tela mostrando outra. `grep` de "tu/teu/tua", preço, "grátis", nome de arena/empresa real no que aparece.

Mande a prévia (o vídeo INTEIRO, com som: `/video-som`) ao Leo/José. Final depois do ok: `kit/cinema.sh <slug>` (4–7 min, um por vez),
som de novo, `bash $S/conferir.sh $K/export/<slug>.mp4 -o $K/_revisao --fecho 700-1100`, cópia para a pasta de entrega.
Relatório curto: duração, % parado, títulos com tempos, o que mudou do roteiro e por quê, o que acha mais fraco.
